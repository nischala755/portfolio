from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, ConfigDict, EmailStr, Field

from app.models import ContentStatus


class UserResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: UUID
    email: EmailStr
    is_admin: bool


class LoginRequest(BaseModel):
    email: EmailStr
    password: str = Field(min_length=12, max_length=256)


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserResponse


class ProjectInput(BaseModel):
    slug: str = Field(pattern=r"^[a-z0-9]+(?:-[a-z0-9]+)*$", max_length=120)
    title: str = Field(min_length=2, max_length=180)
    excerpt: str = Field(min_length=10, max_length=500)
    body_mdx: str | None = None
    status: ContentStatus = ContentStatus.DRAFT
    featured: bool = False
    published_at: datetime | None = None


class ProjectResponse(ProjectInput):
    model_config = ConfigDict(from_attributes=True)
    id: UUID
    created_at: datetime
    updated_at: datetime


class PageViewInput(BaseModel):
    path: str = Field(pattern=r"^/", max_length=500)
    referrer_host: str | None = Field(default=None, max_length=255)
