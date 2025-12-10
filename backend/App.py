from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
from datetime import datetime

app = Flask(__name__)

CORS(app, resources={r"/*": {"origins": "*"}}, methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"])


app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///projeto.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db = SQLAlchemy(app)

class Usuario(db.Model):
    __tablename__ = 'usuarios'
    id = db.Column(db.Integer, primary_key=True)
    nome = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    senha = db.Column(db.String(128), nullable=False)
    
    def to_json(self):
        return {"id": self.id, "nome": self.nome, "email": self.email}

class MyList(db.Model):
    __tablename__ = 'my_list'
    id = db.Column(db.Integer, primary_key=True)
    usuario_id = db.Column(db.Integer, db.ForeignKey('usuarios.id'), nullable=False)
    movie_id = db.Column(db.Integer, nullable=False)
    movie_title = db.Column(db.String(200))
    poster_path = db.Column(db.String(200))
    
    def to_json(self):
        return {
            "id": self.id,
            "movie_id": self.movie_id,
            "title": self.movie_title,
            "poster_path": self.poster_path
        }

class Review(db.Model):
    __tablename__ = 'reviews'
    id = db.Column(db.Integer, primary_key=True)
    usuario_id = db.Column(db.Integer, db.ForeignKey('usuarios.id'), nullable=False)
    movie_id = db.Column(db.Integer, nullable=False)
    nota = db.Column(db.Integer, nullable=False)
    comentario = db.Column(db.Text, nullable=True)
    data_criacao = db.Column(db.DateTime, default=datetime.utcnow)
    usuario = db.relationship('Usuario')

@app.route('/')
def home():
    return "Servidor Backend Rodando com Sucesso!"

@app.route('/usuarios', methods=['POST'])
def criar_usuario():
    dados = request.json
    if Usuario.query.filter_by(email=dados.get('email')).first():
        return jsonify({"erro": "Email já cadastrado"}), 400
    novo = Usuario(nome=dados.get('nome'), email=dados.get('email'), senha=dados.get('senha'))
    db.session.add(novo)
    db.session.commit()
    return jsonify({"mensagem": "Usuário criado!", "user": novo.to_json()}), 201

@app.route('/login', methods=['POST'])
def login():
    dados = request.json
    usuario = Usuario.query.filter_by(email=dados.get('email')).first()
    if usuario and usuario.senha == dados.get('senha'):
        return jsonify({"mensagem": "Login realizado!", "user": usuario.to_json()}), 200
    return jsonify({"erro": "Email ou senha incorretos"}), 401



@app.route('/mylist', methods=['POST'])
def add_mylist():
    dados = request.json
    ja_existe = MyList.query.filter_by(usuario_id=dados.get('user_id'), movie_id=dados.get('movie_id')).first()
    if ja_existe:
        return jsonify({"mensagem": "Filme já está na lista!"}), 200

    novo_item = MyList(
        usuario_id=dados.get('user_id'),
        movie_id=dados.get('movie_id'),
        movie_title=dados.get('title'),
        poster_path=dados.get('poster_path')
    )
    db.session.add(novo_item)
    db.session.commit()
    return jsonify({"mensagem": "Adicionado à lista!"}), 201

@app.route('/mylist/<int:user_id>', methods=['GET'])
def get_mylist(user_id):
    itens = MyList.query.filter_by(usuario_id=user_id).all()
    return jsonify([item.to_json() for item in itens]), 200


@app.route('/mylist', methods=['DELETE'])
def delete_from_mylist():
    dados = request.json
    user_id = dados.get('user_id')
    movie_id = dados.get('movie_id')
    
    item = MyList.query.filter_by(usuario_id=user_id, movie_id=movie_id).first()
    
    if item:
        db.session.delete(item)
        db.session.commit()
        return jsonify({"mensagem": "Item removido com sucesso!"}), 200
    else:
        return jsonify({"erro": "Item não encontrado na lista"}), 404

@app.route('/reviews', methods=['POST'])
def add_review():
    dados = request.json
    nova_review = Review(
        usuario_id=dados.get('user_id'),
        movie_id=dados.get('movie_id'),
        nota=dados.get('rating'),
        comentario=dados.get('comment')
    )
    db.session.add(nova_review)
    db.session.commit()
    return jsonify({"mensagem": "Review salva com sucesso!"}), 201

@app.route('/reviews/<int:movie_id>', methods=['GET'])
def get_reviews(movie_id):
    reviews = Review.query.filter_by(movie_id=movie_id).order_by(Review.data_criacao.desc()).all()
    
    lista = []
    for r in reviews:
        lista.append({
            "id": r.id,
            "user_id": r.usuario_id,
            "nota": r.nota,
            "comentario": r.comentario,
            "usuario": r.usuario.nome,
            "data": r.data_criacao.strftime("%d/%m/%Y")
        })
        
    return jsonify(lista), 200

@app.route('/reviews/<int:review_id>', methods=['PUT', 'DELETE'])
def manage_review(review_id):
    review = Review.query.get(review_id)
    
    if not review:
        return jsonify({"erro": "Avaliação não encontrada"}), 404

    if request.method == 'DELETE':
        db.session.delete(review)
        db.session.commit()
        return jsonify({"mensagem": "Avaliação excluída!"}), 200

    if request.method == 'PUT':
        dados = request.json
        novo_texto = dados.get('comment') or dados.get('comentario') or dados.get('texto')
        
        if novo_texto:
            review.comentario = novo_texto
            db.session.commit()
            return jsonify({"mensagem": "Avaliação atualizada!"}), 200
        else:
            return jsonify({"erro": "Texto vazio"}), 400

@app.route('/usuarios/<int:user_id>/senha', methods=['PUT'])
def alterar_senha(user_id):
    dados = request.json
    usuario = Usuario.query.get(user_id)

    if not usuario:
        return jsonify({"erro": "Usuário não encontrado"}), 404


    if usuario.senha != dados.get('senha_atual'):
        return jsonify({"erro": "A senha atual está incorreta."}), 400

    usuario.senha = dados.get('nova_senha')
    db.session.commit()

    return jsonify({"mensagem": "Senha alterada com sucesso!"}), 200


if __name__ == '__main__':
    with app.app_context():
        db.create_all()
    app.run(debug=True)