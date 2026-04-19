from flask import Blueprint, jsonify, request
from services.firebase_service import get_document, get_all_documents
from services.coins_service import add_coins

workouts_bp = Blueprint('workouts', __name__)

@workouts_bp.route('/log', methods=['POST'])
def log_workout():
    data = request.json
    uid = data.get('uid')
    exercise_type = data.get('exerciseType')
    reps = data.get('reps', 0)
    
    if not uid or not exercise_type:
        return jsonify({"error": "Missing data"}), 400
    
    # Look up exercise from Firestore first, fall back to local list
    ex = get_document("exercises", exercise_type)
    if not ex:
        ex = next((e for e in FALLBACK_EXERCISES if e["type"] == exercise_type), None)
    if not ex:
        ex = {"coinRate": 2}  # default rate if nothing found
    
    coins_earned = ex.get("coinRate", 1) * reps
    
    from services.coins_service import add_coins
    new_total = add_coins(uid, coins_earned)
    
    return jsonify({
        "message": "Workout logged",
        "coins_earned": coins_earned,
        "new_total_coins": new_total
    }), 200

FALLBACK_EXERCISES = [
    {"id": "pushups", "type": "pushups", "name": "Pushups", "instruction": "Keep your back straight. Lower chest to floor.", "coinRate": 2},
    {"id": "squats", "type": "squats", "name": "Squats", "instruction": "Feet shoulder-width apart. Lower down slowly.", "coinRate": 2},
    {"id": "jumping_jacks", "type": "jumping_jacks", "name": "Jumping Jacks", "instruction": "Jump feet out while raising arms overhead.", "coinRate": 1},
    {"id": "situps", "type": "situps", "name": "Sit-ups", "instruction": "Core tight, feet flat. Come all the way up.", "coinRate": 2},
    {"id": "burpees", "type": "burpees", "name": "Burpees", "instruction": "Drop to floor, push up, jump up with hands overhead.", "coinRate": 5},
    {"id": "lunge", "type": "lunge", "name": "Lunges", "instruction": "Step forward, lower back knee toward floor. Alternate legs.", "coinRate": 2},
]

@workouts_bp.route('/exercises', methods=['GET'])
def get_exercises():
    exercises = get_all_documents("exercises")
    if not exercises:
        exercises = FALLBACK_EXERCISES
    return jsonify({"exercises": exercises}), 200

@workouts_bp.route('/verify-rep', methods=['POST'])
def verify_workout_rep():
    data = request.json
    frame = data.get('frame')
    exercise_type = data.get('exerciseType')
    
    if not frame or not exercise_type:
        return jsonify({"error": "Missing frame or exercise type"}), 400
        
    from services.gemini_service import verify_rep
    result = verify_rep(frame, exercise_type)
    return jsonify(result), 200
