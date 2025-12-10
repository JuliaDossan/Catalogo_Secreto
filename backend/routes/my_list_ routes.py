from flask import Blueprint, request, jsonify
from database import get_connection

my_list = Blueprint("my_list", __name__)

@my_list.post("/add")
def add_to_list():
    data = request.json
    user_id = data["user_id"]
    tmdb_id = data["tmdb_id"]
    media_type = data["media_type"]
    status = data["status"]

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        INSERT INTO my_list (user_id, tmdb_id, media_type, status)
        VALUES (%s, %s, %s, %s)
    """, (user_id, tmdb_id, media_type, status))

    conn.commit()
    return jsonify({"message": "Adicionado à lista!"})
