from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    app_name: str = "Nischala Engineering Platform API"
    environment: str = "development"
    database_url: str = "sqlite:///./portfolio.db"
    jwt_secret: str = "development-only-secret-change-before-deployment"
    jwt_algorithm: str = "HS256"
    access_token_minutes: int = 15
    refresh_token_days: int = 14
    admin_email: str | None = None
    admin_password: str | None = None
    cors_origins: str = "http://localhost:3000"
    cookie_secure: bool = False
    auto_create_schema: bool = False

    @property
    def cors_origin_list(self) -> list[str]:
        return [origin.strip() for origin in self.cors_origins.split(",") if origin.strip()]


@lru_cache
def get_settings() -> Settings:
    return Settings()
