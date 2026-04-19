import os
from dotenv import load_dotenv
import firebase_admin
from firebase_admin import credentials, firestore

def test_firebase():
    print("Loading .env file...")
    load_dotenv()
    
    project_id = os.environ.get("FIREBASE_PROJECT_ID")
    private_key = os.environ.get("FIREBASE_PRIVATE_KEY")
    client_email = os.environ.get("FIREBASE_CLIENT_EMAIL")
    
    if not all([project_id, private_key, client_email]):
        print("❌ ERROR: Missing credentials in .env")
        print(f"FIREBASE_PROJECT_ID: {'Found' if project_id else 'Missing'}")
        print(f"FIREBASE_PRIVATE_KEY: {'Found' if private_key else 'Missing'}")
        print(f"FIREBASE_CLIENT_EMAIL: {'Found' if client_email else 'Missing'}")
        return

    print(f"Found credentials for project: {project_id}")
    print(f"Client Email: {client_email}")
    
    try:
        print("\nInitializing Firebase Admin...")
        cred = credentials.Certificate({
            "type": "service_account",
            "project_id": project_id,
            "private_key": private_key.replace('\\n', '\n'),
            "client_email": client_email,
            "token_uri": "https://oauth2.googleapis.com/token",
        })
        
        if not firebase_admin._apps:
            firebase_admin.initialize_app(cred)
            
        print("✅ Firebase initialized successfully.")
        
    except Exception as e:
        print(f"❌ ERROR initializing Firebase: {e}")
        print("This usually means your FIREBASE_PRIVATE_KEY is malformed.")
        return

    try:
        print("\nTesting Firestore connection (writing a test document)...")
        db = firestore.client()
        
        # Try to write a test document
        doc_ref = db.collection("system_test").document("connection_test")
        doc_ref.set({"status": "success", "timestamp": firestore.SERVER_TIMESTAMP})
        
        print("✅ Successfully wrote to Firestore!")
        
        print("Testing read...")
        doc = doc_ref.get()
        if doc.exists:
            print("✅ Successfully read from Firestore!")
            print(f"Document Data: {doc.to_dict()}")
        else:
            print("❌ Read failed: Document does not exist.")
            
        print("\nCleaning up...")
        doc_ref.delete()
        print("✅ Test complete. Firebase is working perfectly!")
        
    except Exception as e:
        print(f"❌ ERROR connecting to Firestore: {e}")
        print("\nPossible causes:")
        print("1. 'invalid_grant' - Your service account might be deleted or from the wrong project.")
        print("2. Your machine's clock might be out of sync (check system time).")
        print("3. Network firewall blocking Firestore.")

if __name__ == "__main__":
    test_firebase()
