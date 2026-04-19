from google import genai
import os
import json

client = genai.Client(api_key=os.environ.get("GOOGLE_API_KEY", "dummy"))

def verify_rep(base64_frame, exercise_type):
    from google.genai import types
    try:
        # Construct the Vision payload manually if passing base64
        # google.genai uses Part.from_bytes or part dicts differently? 
        # Actually bytes is best.
        import base64
        image_bytes = base64.b64decode(base64_frame.replace("data:image/jpeg;base64,", ""))
        
        prompt = f"Analyze this frame for a {exercise_type}. Determine if a full repetition has occurred. Output exactly and only valid JSON with keys: 'rep_counted' (boolean), 'form_score' (1-100), 'feedback' (short text)."
        
        response = client.models.generate_content(
            model='gemini-2.5-pro',
            contents=[prompt, types.Part.from_bytes(data=image_bytes, mime_type='image/jpeg')]
        )
        
        text_resp = response.text.replace('```json', '').replace('```', '').strip()
        data = json.loads(text_resp)
        return data
    except Exception as e:
        print(f"Error in verify_rep: {e}")
        return {"rep_counted": False, "form_score": 0, "feedback": "Vision API error"}

def generate_workout_plan(user_data):
    try:
        prompt = f"Create a structured weekly workout plan in JSON format based on this user profile: {json.dumps(user_data)}. Include 4 days of workouts with exercises. Schema: {{'week_plan': [{{'day': 'Day 1', 'focus': 'Upper', 'exercises': ['Pushups']}}]}}"
        response = client.models.generate_content(model='gemini-2.5-pro', contents=prompt)
        text_resp = response.text.replace('```json', '').replace('```', '').strip()
        return json.loads(text_resp)
    except Exception as e:
        print(f"Error in generate_plan: {e}")
        return {"week_plan": []}

def chat_coach(prompt, user_context):
    try:
        response = client.models.generate_content(
            model='gemini-2.5-pro',
            contents=f"User context: {json.dumps(user_context)}\n\nTask: Be an aggressive but motivational fitness coach named AI Iron. {prompt}"
        )
        return response.text
    except Exception as e:
        print(f"Error accessing Gemini API: {e}")
        return "Hey! Keep pushing it! (AI currently offline)"


