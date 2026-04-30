from flask import request, jsonify
from app import app, db, bcrypt
from models import User, Settings, UserRecord
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity

@app.route("/register", methods=["POST"])
def register():
    data = request.json
    if not data or not data.get("username") or not data.get("password"):
        return jsonify({"error": "Username and password required"}), 400
    
    if User.query.filter_by(username=data["username"]).first():
        return jsonify({"error": "User already exists"}), 400
    
    hashed_pw = bcrypt.generate_password_hash(data["password"]).decode('utf-8')
    new_user = User(username=data["username"], password_hash=hashed_pw)
    db.session.add(new_user)
    db.session.commit()
    
    # Create default settings
    user_settings = Settings(user_id=new_user.id)
    db.session.add(user_settings)
    db.session.commit()
    
    return jsonify({"message": "User registered successfully"}), 201

@app.route("/login", methods=["POST"])
def login():
    data = request.json
    user = User.query.filter_by(username=data.get("username")).first()
    
    if user and bcrypt.check_password_hash(user.password_hash, data.get("password")):
        access_token = create_access_token(identity=str(user.id))
        return jsonify(access_token=access_token), 200
    
    return jsonify({"error": "Invalid credentials"}), 401

@app.route("/settings", methods=["GET", "PUT"])
@jwt_required()
def manage_settings():
    user_id = get_jwt_identity()
    settings = Settings.query.filter_by(user_id=user_id).first()
    
    if request.method == "GET":
        return jsonify({
            "theme": settings.theme,
            "notifications": settings.notifications
        })
    
    data = request.json
    if "theme" in data:
        settings.theme = data["theme"]
    if "notifications" in data:
        settings.notifications = data["notifications"]
    
    db.session.commit()
    return jsonify({"message": "Settings updated"})

# Users management (Original functionality)
@app.route("/users", methods=["GET"])
def get_users():
    users = UserRecord.query.all()
    return jsonify([{"id": u.id, "name": u.name} for u in users])

@app.route("/users", methods=["POST"])
def add_user():
    data = request.json
    if not data or "name" not in data:
        return jsonify({"error": "Name is required"}), 400
    
    new_user = UserRecord(name=data["name"])
    db.session.add(new_user)
    db.session.commit()
    return jsonify({"id": new_user.id, "name": new_user.name})

@app.route("/users/<int:user_id>", methods=["DELETE"])
def delete_user(user_id):
    user = UserRecord.query.get(user_id)
    if user:
        db.session.delete(user)
        db.session.commit()
        return jsonify({"success": True})
    return jsonify({"error": "User not found"}), 404
