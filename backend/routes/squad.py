from flask import Blueprint, jsonify, request
from services.firebase_service import get_document, get_all_documents, update_document

squad_bp = Blueprint('squad', __name__)

FALLBACK_SQUADS = [
    {"id": "s1", "name": "Alpha Grinders", "memberUids": ["u1", "u2", "u3"], "totalCoins": 4200},
    {"id": "s2", "name": "Iron Wolves", "memberUids": ["u4", "u5"], "totalCoins": 3100},
    {"id": "s3", "name": "Pact Warriors", "memberUids": ["u6", "u7", "u8", "u9"], "totalCoins": 2750},
    {"id": "demo_squad_1", "name": "Hackathon Heroes", "memberUids": ["demo_user_1"], "totalCoins": 100},
]

@squad_bp.route('/', methods=['GET'])
def get_squads():
    squads = get_all_documents("squads")
    if not squads:
        squads = FALLBACK_SQUADS
    squads = sorted(squads, key=lambda x: x.get("totalCoins", 0), reverse=True)
    return jsonify({"squads": squads}), 200

@squad_bp.route('/<squad_id>', methods=['GET'])
def get_squad(squad_id):
    squad = get_document("squads", squad_id)
    if not squad:
        return jsonify({"error": "Squad not found"}), 404
        
    return jsonify({"squad": squad}), 200

@squad_bp.route('/join', methods=['POST'])
def join_squad():
    data = request.json
    uid = data.get('uid')
    squad_id = data.get('squadId')
    
    if not uid or not squad_id:
        return jsonify({"error": "Missing uid or squadId"}), 400
        
    squad = get_document("squads", squad_id)
    if not squad:
        return jsonify({"error": "Squad not found"}), 404
        
    memberUids = squad.get("memberUids", [])
    if uid not in memberUids:
        memberUids.append(uid)
        update_document("squads", squad_id, {"memberUids": memberUids})
        update_document("users", uid, {"currentSquadId": squad_id})
        
    return jsonify({"message": "Successfully joined squad"}), 200
