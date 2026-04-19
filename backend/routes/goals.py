from flask import Blueprint, jsonify, request
from services.firebase_service import get_all_documents, create_document
import uuid
import datetime

goals_bp = Blueprint('goals', __name__)

# In-memory goals for demo (resets on server restart)
_demo_goals = []

@goals_bp.route('/<uid>', methods=['GET'])
def get_user_goals(uid):
    # Try Firestore first, fall back to in-memory
    try:
        all_goals = get_all_documents("goals")
        user_goals = [g for g in all_goals if g.get("userUid") == uid]
    except Exception:
        user_goals = []
    
    # Merge with in-memory goals
    in_memory = [g for g in _demo_goals if g.get("userUid") == uid]
    combined = user_goals + in_memory
    
    return jsonify({"goals": combined}), 200

@goals_bp.route('/', methods=['POST'])
def create_goal():
    data = request.json
    uid = data.get('uid')
    title = data.get('title')
    deadline_str = data.get('deadline')
    
    if not uid or not title or not deadline_str:
        return jsonify({"error": "Missing required fields"}), 400
    
    goal_id = str(uuid.uuid4())
    goal_data = {
        "id": goal_id,
        "userUid": uid,
        "title": title,
        "partner": data.get('partner', ''), # Accountability partner
        "deadline": deadline_str,
        "status": "active",
        "createdAt": datetime.datetime.utcnow().isoformat()
    }
    
    # Save to Firestore if available, always save in-memory for demo
    create_document("goals", goal_data, doc_id=goal_id)
    _demo_goals.append(goal_data)
    
    return jsonify({"message": "Goal created", "goal": goal_data}), 201
