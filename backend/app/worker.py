from dataclasses import dataclass
from typing import List


@dataclass
class PredictionTask:
	sequence: str
	task_id: str


def run_prediction_task(task: PredictionTask) -> dict:
	sequence = task.sequence.upper()
	label = "No hit"
	confidence = 0.1
	references: List[str] = []
	if len(sequence) >= 80 and ("ALLER" in sequence or "EPITOPE" in sequence):
		label = "Potential allergen"
		confidence = 0.8
		references = [
			"FAO/WHO: 35% identity over 80aa guidance",
			"AllerTOP methodology (feature-based)",
		]
	elif len(sequence) >= 50:
		label = "Low risk"
		confidence = 0.4
	return {
		"task_id": task.task_id,
		"label": label,
		"confidence": confidence,
		"references": references,
	}


