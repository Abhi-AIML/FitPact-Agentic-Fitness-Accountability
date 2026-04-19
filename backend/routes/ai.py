from flask import Blueprint, jsonify, request
from services.gemini_service import chat_coach

ai_bp = Blueprint('ai', __name__)

@ai_bp.route('/coach', methods=['POST'])
def get_coach_chat():
    data = request.json
    message = data.get('message')
    user_context = data.get('user_context', {})
    
    if not message:
        return jsonify({"error": "Message required"}), 400
        
    response = chat_coach(message, user_context)
    return jsonify({"response": response}), 200
