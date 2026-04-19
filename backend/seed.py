from config import db
from routes.workouts import FALLBACK_EXERCISES
from routes.squad import FALLBACK_SQUADS
from routes.challenges import FALLBACK_CHALLENGES
from routes.store import FALLBACK_STORE_ITEMS

def seed_database():
    if db is None:
        print("❌ Cannot seed: Not connected to Firebase")
        return

    print("🌱 Seeding Firebase Firestore with standard data...")

    # Seed Exercises
    print("- Seeding Exercises...")
    for item in FALLBACK_EXERCISES:
        db.collection("exercises").document(item["id"]).set(item)

    # Seed Squads
    print("- Seeding Squads...")
    for item in FALLBACK_SQUADS:
        db.collection("squads").document(item["id"]).set(item)

    # Seed Challenges
    print("- Seeding Challenges...")
    for item in FALLBACK_CHALLENGES:
        db.collection("challenges").document(item["id"]).set(item)

    # Seed Store Items
    print("- Seeding Store...")
    for item in FALLBACK_STORE_ITEMS:
        db.collection("store").document(item["id"]).set(item)

    print("✅ Seeding complete! Go check your Firebase Console.")

if __name__ == "__main__":
    seed_database()
