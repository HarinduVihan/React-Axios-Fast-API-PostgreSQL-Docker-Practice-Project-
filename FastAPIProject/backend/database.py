from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.ext.declarative import declarative_base
from .config import settings

URL_DATABASE = f'postgresql://{settings.database_username}:{settings.database_password}@{settings.database_username}:{settings.database_port}/{settings.database_name}'

engin = create_engine(URL_DATABASE)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engin)

Base = declarative_base()