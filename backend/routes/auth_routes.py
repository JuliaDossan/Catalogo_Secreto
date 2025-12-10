from flask import Blueprint, request, jsonify
from database import get_connection
from werkzeug.security import generate_password_hash, check_password_hash

auth = Blueprint("auth", __name__)

@auth.post("/register")
def register():
    data = request.json
    username = data["username"]
    email = data["email"]
    password = generate_password_hash(data["password"])

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        INSERT INTO users (username, email, password_hash)
        VALUES (%s, %s, %s)
    """, (username, email, password))

    conn.commit()
    return jsonify({"message": "Usuário registrado!"})
