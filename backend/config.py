from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    AUTH_GOOGLE_CLIENT_ID: str
    AUTH_GOOGLE_SECRET_ID: str


    model_config = SettingsConfigDict(env_file=".env")

settings = Settings()