from datetime import UTC, datetime
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.api.deps import get_admin_user
from app.db.session import get_db
from app.models import AuditEvent, ContentStatus, Project, User
from app.schemas import ProjectInput, ProjectResponse

router = APIRouter(prefix="/admin/projects", tags=["admin-projects"])


def record_audit(database: Session, actor: User, action: str, project: Project) -> None:
    database.add(AuditEvent(actor_id=actor.id, action=action, entity_type="project", entity_id=str(project.id)))


@router.get("", response_model=list[ProjectResponse])
def list_projects(database: Session = Depends(get_db), _: User = Depends(get_admin_user)) -> list[Project]:
    return list(database.scalars(select(Project).order_by(Project.updated_at.desc())))


@router.post("", response_model=ProjectResponse, status_code=status.HTTP_201_CREATED)
def create_project(payload: ProjectInput, database: Session = Depends(get_db), admin: User = Depends(get_admin_user)) -> Project:
    project = Project(**payload.model_dump())
    if project.status == ContentStatus.PUBLISHED and project.published_at is None:
        project.published_at = datetime.now(UTC)
    database.add(project)
    try:
        database.flush()
    except IntegrityError as error:
        database.rollback()
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Project slug already exists") from error
    record_audit(database, admin, "project.created", project)
    database.commit()
    database.refresh(project)
    return project


@router.put("/{project_id}", response_model=ProjectResponse)
def update_project(project_id: UUID, payload: ProjectInput, database: Session = Depends(get_db), admin: User = Depends(get_admin_user)) -> Project:
    project = database.get(Project, project_id)
    if project is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Project not found")
    for field, value in payload.model_dump().items():
        setattr(project, field, value)
    if project.status == ContentStatus.PUBLISHED and project.published_at is None:
        project.published_at = datetime.now(UTC)
    record_audit(database, admin, "project.updated", project)
    database.commit()
    database.refresh(project)
    return project


@router.delete("/{project_id}", status_code=status.HTTP_204_NO_CONTENT)
def archive_project(project_id: UUID, database: Session = Depends(get_db), admin: User = Depends(get_admin_user)) -> None:
    project = database.get(Project, project_id)
    if project is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Project not found")
    project.status = ContentStatus.ARCHIVED
    record_audit(database, admin, "project.archived", project)
    database.commit()
