from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base
from maya_backend.core import ConfigurationSettings


# The Engine manages the connection pool
engine = create_engine(ConfigurationSettings.database_url)

# SessionLocal will be used to create independent database sessions for each request
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Base class for SQLAlchemy models (Entities)
BaseEntity = declarative_base()

# Dependency to yield a database session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()