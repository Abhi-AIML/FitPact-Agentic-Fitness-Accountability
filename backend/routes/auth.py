from flask import Blueprint, jsonify, request
from services.firebase_service import get_document, create_document, update_document

auth_bp = Blueprint('auth', __name__)

@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.json
    uid = data.get('uid')
    if not uid:
        return jsonify({"error": "Missing uid"}), 400
        
    user = get_document("users", uid)
    if not user:
        # Create user if it doesn't exist
        new_user = {
            "email": data.get('email', ''),
            "displayName": data.get('displayName', 'New User'),
            "photoURL": data.get('photoURL', ''),
            "coins": 0,
            "streak": 0,
            "currentSquadId": None
        }
        create_document("users", new_user, doc_id=uid)
        user = {**new_user, "id": uid, "uid": uid}
    else:
        # Ensure returned doc also has uid/id
        user["id"] = user.get("id", uid)
        user["uid"] = user.get("uid", uid)
        
    return jsonify({"message": "Login successful", "user": user}), 200

@auth_bp.route('/me', methods=['GET'])
def get_me():
    # In a full setup, assume a middleware validates a token and sets request.uid
    # For hackathon demo, we accept uid as a query param
    uid = request.args.get('uid')
    if not uid:
        return jsonify({"error": "Missing uid parameter"}), 400
        
    user = get_document("users", uid)
    if not user:
        return jsonify({"error": "User not found"}), 404
        
    return jsonify({"user": user}), 200
