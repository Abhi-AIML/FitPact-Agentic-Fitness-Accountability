from flask import Blueprint, jsonify, request
from services.firebase_service import get_all_documents

challenges_bp = Blueprint('challenges', __name__)

FALLBACK_CHALLENGES = [
    {"id": "c1", "type": "Weekly", "title": "100 Pushups Challenge", "target": "100 pushups in 7 days", "coinReward": 500},
    {"id": "c2", "type": "Daily", "title": "Morning Burpee Blast", "target": "20 burpees before 9am", "coinReward": 100},
    {"id": "c3", "type": "Squad", "title": "Squad Squat War", "target": "Squad completes 1000 squats", "coinReward": 1000},
]

@challenges_bp.route('/', methods=['GET'])
def get_challenges():
    challenges = get_all_documents("challenges")
    if not challenges:
        challenges = FALLBACK_CHALLENGES
    return jsonify({"challenges": challenges}), 200
