import os
from typing import Iterator

from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, Session, declarative_base


DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./allernmap.db")

# SQLite needs check_same_thread=False for multithreaded FastAPI dev server
engine = create_engine(
	DATABASE_URL,
	connect_args={"check_same_thread": False} if DATABASE_URL.startswith("sqlite") else {},
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()


def get_db() -> Iterator[Session]:
	db = SessionLocal()
	try:
		yield db
	except Exception:
		db.rollback()
		raise
	finally:
		db.close()


def init_db() -> None:
	from . import models  # noqa: F401 - register models
	Base.metadata.create_all(bind=engine)


