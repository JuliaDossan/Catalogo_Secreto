import os
DB_HOST = "localhost"
DB_USER = "root"
DB_PASSWORD = "senac"     
DB_NAME = "catalogo_secreto"

# CONFIGURAÇÕES DO TMDB
TMDB_API_KEY = "SUA_CHAVE_AQUI"  

# OUTRAS CONFIGURAÇÕES DO FLASK
SECRET_KEY = os.urandom(24)  # usado para sessões, autenticação etc.
