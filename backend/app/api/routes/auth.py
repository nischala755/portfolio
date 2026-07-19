from datetime import UTC, datetime, timedelta
from uuid import UUID, uuid4

from fastapi import APIRouter, Cookie, Depends, HTTPException, Response, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.api.deps import get_current_user
from app.core.config import get_settings
from app.db.session import get_db
from app.models import RefreshSession, User
from app.schemas import LoginRequest, TokenResponse, UserResponse
from app.services.security import create_token, decode_token, verify_password

router = APIRouter(prefix="/auth", tags=["auth"])


def set_refresh_cookie(response: Response, token: str) -> None:
    settings = get_settings()
    response.set_cookie(
        key="refresh_token",
        value=token,
        httponly=True,
        secure=settings.cookie_secure,
        samesite="lax",
        max_age=settings.refresh_token_days * 24 * 60 * 60,
        path="/api/v1/auth",
    )


@router.post("/login", response_model=TokenResponse)
def login(payload: LoginRequest, response: Response, database: Session = Depends(get_db)) -> TokenResponse:
    user = database.scalar(select(User).where(User.email == payload.email.lower()))
    if user is None or not user.is_active or not verify_password(payload.password, user.password_hash):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid email or password")

    settings = get_settings()
    refresh_id = str(uuid4())
    expires_at = datetime.now(UTC) + timedelta(days=settings.refresh_token_days)
    database.add(RefreshSession(user_id=user.id, token_id=refresh_id, expires_at=expires_at))
    database.commit()
    access_token = create_token(str(user.id), "access", timedelta(minutes=settings.access_token_minutes))
    refresh_token = create_token(str(user.id), "refresh", timedelta(days=settings.refresh_token_days), refresh_id)
    set_refresh_cookie(response, refresh_token)
    return TokenResponse(access_token=access_token, user=UserResponse.model_validate(user))


@router.post("/refresh", response_model=TokenResponse)
def refresh(response: Response, refresh_token: str | None = Cookie(default=None), database: Session = Depends(get_db)) -> TokenResponse:
    if not refresh_token:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Refresh token required")
    payload = decode_token(refresh_token, "refresh")
    session = database.scalar(select(RefreshSession).where(RefreshSession.token_id == payload["jti"]))
    expires_at = session.expires_at.replace(tzinfo=UTC) if session and session.expires_at.tzinfo is None else session.expires_at if session else None
    if session is None or session.revoked_at is not None or expires_at < datetime.now(UTC):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Refresh session is unavailable")
    user = database.get(User, UUID(payload["sub"]))
    if user is None or not user.is_active:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="User is unavailable")
    session.revoked_at = datetime.now(UTC)
    settings = get_settings()
    refresh_id = str(uuid4())
    database.add(RefreshSession(user_id=user.id, token_id=refresh_id, expires_at=datetime.now(UTC) + timedelta(days=settings.refresh_token_days)))
    database.commit()
    token = create_token(str(user.id), "access", timedelta(minutes=settings.access_token_minutes))
    set_refresh_cookie(response, create_token(str(user.id), "refresh", timedelta(days=settings.refresh_token_days), refresh_id))
    return TokenResponse(access_token=token, user=UserResponse.model_validate(user))


@router.post("/logout", status_code=status.HTTP_204_NO_CONTENT)
def logout(response: Response) -> None:
    response.delete_cookie("refresh_token", path="/api/v1/auth")


@router.get("/me", response_model=UserResponse)
def me(current_user: User = Depends(get_current_user)) -> UserResponse:
    return UserResponse.model_validate(current_user)
