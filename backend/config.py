from typing import List
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    CORS_ORIGINS: List[str]

    class Config:
        env_file = ".env"

settings = Settings()
