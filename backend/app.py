from flask import Flask, jsonify, send_from_directory
from flask_cors import CORS
from apscheduler.schedulers.background import BackgroundScheduler
import datetime
import os

def check_expired_goals():
    print(f"[{datetime.datetime.now()}] Checking expired goals...")
    # This logic will be fleshed out to update goals past their deadline

def create_app():
    # In production, we serve the frontend from 'static' folder
    # In development, Vite handles the frontend
    template_dir = os.path.abspath('static')
    app = Flask(__name__, static_folder=template_dir, static_url_path='')
    CORS(app, resources={r"/api/*": {"origins": "*"}})

    # Setup Scheduler
    scheduler = BackgroundScheduler()
    scheduler.add_job(func=check_expired_goals, trigger="interval", hours=24)
    scheduler.start()

    from routes.auth import auth_bp
    from routes.workouts import workouts_bp
    from routes.squad import squad_bp
    from routes.challenges import challenges_bp
    from routes.goals import goals_bp
    from routes.store import store_bp
    from routes.ai import ai_bp

    app.register_blueprint(auth_bp, url_prefix='/api/auth')
    app.register_blueprint(workouts_bp, url_prefix='/api/workouts')
    app.register_blueprint(squad_bp, url_prefix='/api/squad')
    app.register_blueprint(challenges_bp, url_prefix='/api/challenges')
    app.register_blueprint(goals_bp, url_prefix='/api/goals')
    app.register_blueprint(store_bp, url_prefix='/api/store')
    app.register_blueprint(ai_bp, url_prefix='/api/ai')

    @app.route('/api/health', methods=['GET'])
    def health_check():
        return jsonify({"status": "ok", "message": "FitPact API is running"}), 200

    # Mute Socket.io 404 noise (common in dev environments/browser extensions)
    @app.route('/socket.io/', methods=['GET', 'POST'])
    def mute_socketio():
        return "", 200

    @app.route('/', defaults={'path': ''})
    @app.route('/<path:path>')
    def catch_all(path):
        if path != "" and os.path.exists(os.path.join(app.static_folder, path)):
            return send_from_directory(app.static_folder, path)
        else:
            return send_from_directory(app.static_folder, 'index.html')

    return app

app = create_app()

if __name__ == '__main__':
    port = int(os.environ.get("PORT", 5000))
    # In production, debug should be False
    is_debug = os.environ.get("FLASK_ENV") == "development"
    app.run(host='0.0.0.0', port=port, debug=is_debug)
