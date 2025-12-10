from flask import Blueprint, request, jsonify
from Catalogo_Secreto.backend.services.tmdb_service import search_movie, get_movie_details

my_list = Blueprint("my_list", __name__)

@my_list.get("/search")
def search():
    query = request.args.get("q")
    data = search_movie(query)
    return jsonify(data)
