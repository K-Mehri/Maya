from functools import lru_cache
from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict

# parents = [core, maya_backed/, src/, Project root]
ENV_FILE = Path(__file__).resolve().parents[1] / ".env"  # resolve .env file path

class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=ENV_FILE, env_file_encoding="utf-8", extra="ignore")

    database_url: str


# Least Recently Used (lru) cache to save the function return value so the config is only read once
@lru_cache()
def get_settings() -> Settings:
    return Settings()

settings = get_settings()