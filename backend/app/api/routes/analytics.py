from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models import PageView
from app.schemas import PageViewInput

router = APIRouter(prefix="/analytics", tags=["analytics"])


@router.post("/page-views", status_code=status.HTTP_202_ACCEPTED)
def record_page_view(payload: PageViewInput, database: Session = Depends(get_db)) -> None:
    database.add(PageView(path=payload.path, referrer_host=payload.referrer_host))
    database.commit()
