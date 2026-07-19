"""add privacy-minimal page views

Revision ID: 20260719_02
Revises: 20260719_01
"""

from alembic import op
import sqlalchemy as sa

revision = "20260719_02"
down_revision = "20260719_01"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table("page_views", sa.Column("id", sa.Uuid(), primary_key=True), sa.Column("path", sa.String(500), nullable=False), sa.Column("referrer_host", sa.String(255)), sa.Column("occurred_at", sa.DateTime(timezone=True), server_default=sa.text("CURRENT_TIMESTAMP")))
    op.create_index("ix_page_views_path", "page_views", ["path"])
    op.create_index("ix_page_views_occurred_at", "page_views", ["occurred_at"])


def downgrade() -> None:
    op.drop_table("page_views")
