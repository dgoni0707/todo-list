from flask import Flask, g, render_template, request, jsonify
import sqlite3
import os

app = Flask(__name__)

DATABASE = "my.db"

# Инициализация базы
def init_db():
    conn = sqlite3.connect(DATABASE)
    with open("db/schema.sql") as f:
        conn.executescript(f.read())
    conn.close()

# Инициализировать при первом запуске или если таблица отсутствует
try:
    conn = sqlite3.connect(DATABASE)
    conn.execute("SELECT 1 FROM users LIMIT 1")
    conn.close()
except sqlite3.OperationalError:
    init_db()

# Получение соединения с базой
def get_db():
    db = getattr(g, "_database", None)
    if db is None:
        db = g._database = sqlite3.connect(DATABASE)
    return db

@app.teardown_appcontext
def close_connection(exception):
    db = getattr(g, "_database", None)
    if db is not None:
        db.close()

# Главная страница (frontend)
@app.route("/")
def index():
    return render_template("index.html")

# Получить всех пользователей
@app.route("/users")
def get_users():
    cur = get_db().cursor()
    cur.execute("SELECT id, name FROM users")
    users = [{"id": row[0], "name": row[1]} for row in cur.fetchall()]
    return jsonify(users)

# Добавить пользователя
@app.route("/users", methods=["POST"])
def add_user():
    data = request.json
    if not data or "name" not in data:
        return jsonify({"error": "Name is required"}), 400
    cur = get_db().cursor()
    cur.execute("INSERT INTO users (name) VALUES (?)", (data["name"],))
    get_db().commit()
    return jsonify({"id": cur.lastrowid, "name": data["name"]})

# Удалить пользователя
@app.route("/users/<int:user_id>", methods=["DELETE"])
def delete_user(user_id):
    cur = get_db().cursor()
    cur.execute("DELETE FROM users WHERE id = ?", (user_id,))
    get_db().commit()
    return jsonify({"success": True})

if __name__ == "__main__":
    app.run(debug=True)
