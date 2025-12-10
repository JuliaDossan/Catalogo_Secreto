import requests
import os

TMDB_API_KEY = "SUA_API_KEY"
BASE_URL = "https://api.themoviedb.org/3"

def search_movie(query):
    url = f"{BASE_URL}/search/multi"
    params = {
        "api_key": TMDB_API_KEY,
        "query": query,
        "language": "pt-BR"
    }
    r = requests.get(url, params=params)
    return r.json()

def get_movie_details(media_type, tmdb_id):
    url = f"{BASE_URL}/{media_type}/{tmdb_id}"
    params = {"api_key": TMDB_API_KEY, "language": "pt-BR"}
    r = requests.get(url, params=params)
    return r.json()
