from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from .db import get_db, init_db
from .schemas import PredictionRequest, PredictionResponse, ReportCreate, ReportOut, AllergenSearchQuery, AllergenOut


app = FastAPI(title="Allernmap API", version="0.1.0")

app.add_middleware(
	CORSMiddleware,
	allow_origins=["*"],
	allow_credentials=True,
	allow_methods=["*"],
	allow_headers=["*"],
)


@app.on_event("startup")
def on_startup() -> None:
	init_db()


@app.get("/health")
def health() -> dict:
	return {"status": "ok"}


@app.post("/predict", response_model=PredictionResponse)
def predict(request: PredictionRequest, db: Session = Depends(get_db)) -> PredictionResponse:
	# Placeholder hybrid logic: in MVP, deterministically classify by length and keyword
	sequence = request.sequence or ""
	label = "No hit"
	confidence = 0.1
	references: list[str] = []

	seq_upper = sequence.upper()
	if len(seq_upper) >= 80 and ("ALLER" in seq_upper or "EPITOPE" in seq_upper):
		label = "Potential allergen"
		confidence = 0.8
		references = [
			"FAO/WHO: 35% identity over 80aa guidance",
			"AllerTOP methodology (feature-based)"
		]
	elif len(seq_upper) >= 50:
		label = "Low risk"
		confidence = 0.4

	return PredictionResponse(
		label=label,
		confidence=confidence,
		references=references,
	)


@app.post("/reports", response_model=ReportOut)
def submit_report(payload: ReportCreate, db: Session = Depends(get_db)) -> ReportOut:
	from .models import Report
	obj = Report(
		latitude=payload.lat,
		longitude=payload.long,
		region=payload.region,
		allergen=payload.allergen,
		source=payload.source,
		reference=payload.reference,
		date=payload.date,
		severity=payload.severity,
		status="pending",
	)
	db.add(obj)
	db.commit()
	db.refresh(obj)
	return ReportOut.from_orm(obj)


@app.get("/reports", response_model=list[ReportOut])
def list_reports(db: Session = Depends(get_db)) -> list[ReportOut]:
	from .models import Report
	items = db.query(Report).order_by(Report.created_at.desc()).all()
	return [ReportOut.from_orm(x) for x in items]


@app.post("/db/explore", response_model=list[AllergenOut])
def explore_allergens(query: AllergenSearchQuery, db: Session = Depends(get_db)) -> list[AllergenOut]:
	from .models import Allergen
	q = db.query(Allergen)
	if query.term:
		term = f"%{query.term.lower()}%"
		q = q.filter((Allergen.name.ilike(term)) | (Allergen.source_organism.ilike(term)) | (Allergen.family.ilike(term)))
	results = q.limit(50).all()
	return [AllergenOut.from_orm(x) for x in results]


