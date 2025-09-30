from datetime import date, datetime
from typing import Optional, List

from pydantic import BaseModel, Field


class PredictionRequest(BaseModel):
	sequence: str = Field(..., description="Protein sequence in FASTA or raw format")


class PredictionResponse(BaseModel):
	label: str
	confidence: float
	references: List[str] = []


class ReportCreate(BaseModel):
	lat: float
	long: float
	region: str
	allergen: str
	source: Optional[str] = None
	reference: Optional[str] = None
	date: Optional[date] = None
	severity: Optional[str] = None


class ReportOut(BaseModel):
	id: int
	latitude: float
	longitude: float
	region: str
	allergen: str
	source: Optional[str] = None
	reference: Optional[str] = None
	date: Optional[date] = None
	severity: Optional[str] = None
	status: str
	created_at: datetime

	class Config:
		orm_mode = True


class AllergenSearchQuery(BaseModel):
	term: Optional[str] = None


class AllergenOut(BaseModel):
	id: int
	name: str
	source_organism: Optional[str] = None
	family: Optional[str] = None
	sequence: Optional[str] = None
	known_epitopes: Optional[str] = None
	created_at: datetime

	class Config:
		orm_mode = True


