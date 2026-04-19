from config import db
import concurrent.futures

def _firestore_with_timeout(func, timeout=3):
    """Run a Firestore operation with a hard timeout. Returns None if it hangs."""
    with concurrent.futures.ThreadPoolExecutor(max_workers=1) as executor:
        future = executor.submit(func)
        try:
            return future.result(timeout=timeout)
        except concurrent.futures.TimeoutError:
            print(f"[Firestore] Query timed out after {timeout}s — using fallback data")
            return None
        except Exception as e:
            print(f"[Firestore] Query error: {e}")
            return None

def create_document(collection_name, data, doc_id=None):
    if db is None:
        return None
    def _do():
        collection_ref = db.collection(collection_name)
        if doc_id:
            collection_ref.document(str(doc_id)).set(data)
            return doc_id
        else:
            _, doc_ref = collection_ref.add(data)
            return doc_ref.id
    return _firestore_with_timeout(_do)

def get_document(collection_name, doc_id):
    if db is None:
        return None
    def _do():
        doc_ref = db.collection(collection_name).document(str(doc_id))
        doc = doc_ref.get()
        if doc.exists:
            return {**doc.to_dict(), "id": doc.id}
        return None
    return _firestore_with_timeout(_do)

def get_all_documents(collection_name):
    if db is None:
        return []
    def _do():
        docs = db.collection(collection_name).stream()
        return [{**doc.to_dict(), "id": doc.id} for doc in docs]
    result = _firestore_with_timeout(_do, timeout=4)
    return result if result is not None else []

def update_document(collection_name, doc_id, data):
    if db is None:
        return False
    def _do():
        doc_ref = db.collection(collection_name).document(str(doc_id))
        doc_ref.update(data)
        return True
    result = _firestore_with_timeout(_do)
    return result is True

def delete_document(collection_name, doc_id):
    if db is None:
        return False
    def _do():
        db.collection(collection_name).document(str(doc_id)).delete()
        return True
    result = _firestore_with_timeout(_do)
    return result is True
