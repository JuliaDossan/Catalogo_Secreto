from flask import Blueprint, request, jsonify
from database import get_connection

reviews = Blueprint("reviews", __name__)

@reviews.post("/review")
def add_review():
    data = request.json

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        INSERT INTO reviews (user_id, tmdb_id, media_type, rating, comment)
        VALUES (%s, %s, %s, %s, %s)
    """, (
        data["user_id"],
        data["tmdb_id"],
        data["media_type"],
        data["rating"],
        data["comment"],
    ))

    conn.commit()
    return jsonify({"message": "Review adicionada!"})
