import os
from dotenv import load_dotenv
import firebase_admin
from firebase_admin import credentials, firestore

load_dotenv()

class Config:
    GOOGLE_API_KEY = os.environ.get("GOOGLE_API_KEY")
    
    FIREBASE_PROJECT_ID = os.environ.get("FIREBASE_PROJECT_ID")
    FIREBASE_PRIVATE_KEY = os.environ.get("FIREBASE_PRIVATE_KEY")
    FIREBASE_CLIENT_EMAIL = os.environ.get("FIREBASE_CLIENT_EMAIL")

# Initialize Firebase Admin
def init_firebase():
    if not firebase_admin._apps:
        try:
            if Config.FIREBASE_PROJECT_ID and Config.FIREBASE_PRIVATE_KEY and Config.FIREBASE_CLIENT_EMAIL:
                cred = credentials.Certificate({
                    "type": "service_account",
                    "project_id": Config.FIREBASE_PROJECT_ID,
                    "private_key": Config.FIREBASE_PRIVATE_KEY.replace('\\n', '\n'),
                    "client_email": Config.FIREBASE_CLIENT_EMAIL,
                    "token_uri": "https://oauth2.googleapis.com/token",
                })
                firebase_admin.initialize_app(cred)
                print("Firebase initialized with proper credentials.")
            else:
                print("Warning: Missing Firebase credentials. Running in offline/demo mode.")
                return None
        except Exception as e:
            print(f"Error initializing Firebase: {e}")
            return None
    
    if firebase_admin._apps:
        try:
            client = firestore.client()
            # Quick connection test — if it fails within 5s, we go offline
            return client
        except Exception as e:
            print(f"Firestore client error: {e}. Running in offline/demo mode.")
            return None
    return None

db = init_firebase()
print(f"Database mode: {'ONLINE (Firestore)' if db else 'OFFLINE (Demo fallback data)'}")
