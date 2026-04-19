from config import db
from services.firebase_service import _firestore_with_timeout

def add_coins(uid: str, amount: int) -> int:
    """Atomic coin add. Returns new total, or -1 on failure."""
    if db is None or not uid:
        print(f"[Coins] DB offline — cannot persist coins for {uid}")
        return -1

    def _do():
        from google.cloud.firestore import Increment
        doc_ref = db.collection("users").document(uid)
        # Use set with merge=True so it works even if user doc doesn't exist yet
        doc_ref.set({"coins": Increment(amount)}, merge=True)
        updated = doc_ref.get()
        return updated.to_dict().get("coins", 0) if updated.exists else 0

    result = _firestore_with_timeout(_do, timeout=5)
    if result is None:
        print(f"[Coins] Timeout adding {amount} coins for {uid}")
        return -1
    print(f"[Coins] ✅ Added {amount} coins to {uid}. New total: {result}")
    return result


def spend_coins(uid: str, amount: int) -> bool:
    """Spend coins if user has enough."""
    if db is None or not uid:
        return False

    def _do():
        doc_ref = db.collection("users").document(uid)
        doc = doc_ref.get()
        if not doc.exists:
            return False
        current = doc.to_dict().get("coins", 0)
        if current >= amount:
            doc_ref.update({"coins": current - amount})
            return True
        return False

    result = _firestore_with_timeout(_do, timeout=5)
    return result is True
