from datetime import datetime
from sqlalchemy import Column, Integer, String, Float, Date, DateTime, Text

from .db import Base


class User(Base):
	__tablename__ = "users"

	id = Column(Integer, primary_key=True, index=True)
	email = Column(String(255), unique=True, index=True, nullable=False)
	name = Column(String(255), nullable=True)
	reputation = Column(Integer, default=0)
	created_at = Column(DateTime, default=datetime.utcnow)


class Allergen(Base):
	__tablename__ = "allergens"

	id = Column(Integer, primary_key=True, index=True)
	name = Column(String(255), index=True, nullable=False)
	source_organism = Column(String(255), index=True)
	family = Column(String(255), index=True)
	sequence = Column(Text, nullable=True)
	known_epitopes = Column(Text, nullable=True)
	created_at = Column(DateTime, default=datetime.utcnow)


class Prediction(Base):
	__tablename__ = "predictions"

	id = Column(Integer, primary_key=True, index=True)
	user_id = Column(Integer, index=True, nullable=True)
	sequence = Column(Text, nullable=False)
	label = Column(String(64), nullable=False)
	confidence = Column(Float, nullable=False)
	references = Column(Text, nullable=True)
	created_at = Column(DateTime, default=datetime.utcnow)


class Report(Base):
	__tablename__ = "reports"

	id = Column(Integer, primary_key=True, index=True)
	latitude = Column(Float, nullable=False)
	longitude = Column(Float, nullable=False)
	region = Column(String(255), index=True, nullable=False)
	allergen = Column(String(255), index=True, nullable=False)
	source = Column(String(255), nullable=True)
	reference = Column(Text, nullable=True)
	date = Column(Date, nullable=True)
	severity = Column(String(64), nullable=True)  # e.g., low/medium/high
	status = Column(String(64), default="pending")
	created_at = Column(DateTime, default=datetime.utcnow)


