from flask import Blueprint, jsonify, request
from services.firebase_service import get_document, get_all_documents

store_bp = Blueprint('store', __name__)

FALLBACK_STORE_ITEMS = [
    {"id": "item0", "name": "Daily Glory Badge (Test Item)", "category": "Achievement", "price": 5, "image_url": "https://images.unsplash.com/photo-1578262825743-a4e402caab76?w=400"},
    {"id": "item1", "name": "FitPact Water Bottle", "category": "Gear", "price": 300, "image_url": "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400"},
    {"id": "item2", "name": "Protein Bar (Box of 12)", "category": "Nutrition", "price": 500, "image_url": "https://images.unsplash.com/photo-1622484212850-eb596d769edc?w=400"},
    {"id": "item3", "name": "Resistance Bands Set", "category": "Equipment", "price": 800, "image_url": "https://images.unsplash.com/photo-1598971861713-54ad16a7e72e?w=400"},
    {"id": "item4", "name": "Yoga Mat", "category": "Equipment", "price": 600, "image_url": "https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=400"},
    {"id": "item5", "name": "1 Month Premium Access", "category": "Membership", "price": 1000, "image_url": "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400"},
]

# In-memory store for demo purchases (resets on server restart)
_demo_purchases = []

@store_bp.route('/', methods=['GET'])
def get_store_items():
    return jsonify({"items": FALLBACK_STORE_ITEMS}), 200

@store_bp.route('/buy', methods=['POST'])
def buy_item():
    data = request.json
    uid = data.get('uid')
    item_id = data.get('itemId')
    current_coins = data.get('currentCoins', 0)  # Frontend passes current coins for demo
    
    if not uid or not item_id:
        return jsonify({"error": "Missing uid or itemId"}), 400
    
    # Try to get item from Firestore, fall back to our list
    item = get_document("store", item_id)
    if not item:
        item = next((i for i in FALLBACK_STORE_ITEMS if i["id"] == item_id), None)
    
    if not item:
        return jsonify({"error": "Item not found"}), 404
    
    price = item.get("price", 0)
    
    if current_coins < price:
        return jsonify({"error": f"Almost there! You need {price - current_coins} more coins. Crush your next workout to unlock this! 💪"}), 400

    from services.coins_service import spend_coins
    success = spend_coins(uid, price)
    
    if not success:
        return jsonify({"error": "Purchase failed. Please try again."}), 500
        
    _demo_purchases.append({"uid": uid, "item": item["name"]})
    
    return jsonify({
        "message": f"Successfully purchased {item.get('name')}! 🎉",
        "remaining_coins": current_coins - price
    }), 200
