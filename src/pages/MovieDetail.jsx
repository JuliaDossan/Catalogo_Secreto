import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import { getMovieInfo } from "../api";
import { UserContext } from "../components/UserContext";
import "./MovieDetail.css";

export default function MovieDetail() {
  const { id } = useParams();
  const { user } = useContext(UserContext);
  
  const [movie, setMovie] = useState(null);
  const [rating, setRating] = useState(0); 
  const [comment, setComment] = useState(""); 
  const [reviewsList, setReviewsList] = useState([]); 
  const [trailerKey, setTrailerKey] = useState(null); 
  const [showModal, setShowModal] = useState(false);
  

  const [editingId, setEditingId] = useState(null); 
  const [editText, setEditText] = useState("");    

  useEffect(() => {
    const loadMovieData = async () => {
      let type = "movie";
      let info = await getMovieInfo(id, "movie");
      
      if (!info || info.success === false) {
          type = "tv";
          info = await getMovieInfo(id, "tv");
      }
      setMovie(info);

      try {
        const API_KEY = "126a842145c83dbd35d96c41e789f95d"; 
        const resPt = await fetch(`https://api.themoviedb.org/3/${type}/${id}/videos?api_key=${API_KEY}&language=pt-BR`);
        const dataPt = await resPt.json();
        let trailer = dataPt.results?.find(vid => vid.type === "Trailer" && vid.site === "YouTube");

        if (!trailer) {
             const resEn = await fetch(`https://api.themoviedb.org/3/${type}/${id}/videos?api_key=${API_KEY}&language=en-US`);
             const dataEn = await resEn.json();
             trailer = dataEn.results?.find(vid => vid.type === "Trailer" && vid.site === "YouTube");
        }
        if (trailer) setTrailerKey(trailer.key);

      } catch (error) {
          console.error("Erro ao buscar trailer:", error);
      }
    };
    loadMovieData();
  }, [id]);

  
  useEffect(() => {
    fetchReviews();
  }, [id]); 

  async function fetchReviews() {
    try {
        const res = await fetch(`http://127.0.0.1:5000/reviews/${id}`);
        if (res.ok) {
            const data = await res.json();
            setReviewsList(data);
        }
    } catch (error) {
        console.error("Erro ao buscar reviews", error);
    }
  }


  async function handleDeleteReview(reviewId) {
    if (!window.confirm("Tem certeza que deseja excluir sua avaliação?")) return;

    try {
      const response = await fetch(`http://127.0.0.1:5000/reviews/${reviewId}`, {
        method: "DELETE",
      });

      if (response.ok) {
        setReviewsList(reviewsList.filter((r) => r.id !== reviewId));
      } else {
        alert("Erro ao excluir.");
      }
    } catch (error) {
      console.error("Erro ao excluir review:", error);
    }
  }

  function handleStartEdit(review) {
    setEditingId(review.id);
    setEditText(review.comentario); 
  }

  async function handleSaveEdit(reviewId) {
    console.log("Tentando editar review:", reviewId, "Novo texto:", editText);

    try {
        const response = await fetch(`http://127.0.0.1:5000/reviews/${reviewId}`, {
            method: "PUT", 
            headers: { 
                "Content-Type": "application/json",
                "Access-Control-Allow-Origin": "*" 
            },
            // Enviamos com duas chaves possíveis para garantir que o Python entenda
            body: JSON.stringify({ 
                comment: editText,     
                comentario: editText,  
                texto: editText        
            }), 
        });

        if (response.ok) {
            alert("Comentário atualizado!");
            setReviewsList(reviewsList.map(r => 
                r.id === reviewId ? { ...r, comentario: editText } : r
            ));
            setEditingId(null);
        } else {
            const errorData = await response.json();
            alert("Erro ao editar: " + (errorData.erro || response.statusText));
            console.error("Erro Backend:", errorData);
        }
    } catch (error) {
        console.error("Erro de conexão ao editar:", error);
        alert("Erro ao conectar com o servidor.");
    }
}

  async function handleAddMyList() {
    if (!user) return alert("Faça login para salvar filmes!");

    try {
      const response = await fetch("http://127.0.0.1:5000/mylist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: user.id,
          movie_id: movie.id,
          title: movie.title || movie.name,
          poster_path: movie.poster_path
        }),
      });

      if (response.ok) alert("Adicionado à lista!");
      else alert("Erro ao salvar.");
    } catch (error) {
      console.error("Erro no backend:", error);
    }
  }

  async function handleSubmitReview(e) {
    e.preventDefault();
    if (!user) return alert("Faça login para avaliar!");
    if (rating === 0) return alert("Dê uma nota!");

    try {
      const response = await fetch("http://127.0.0.1:5000/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: user.id,
          movie_id: movie.id,
          rating: rating,
          comment: comment
        }),
      });

      if (response.ok) {
        alert("Avaliação enviada!");
        setComment("");
        setRating(0);
        fetchReviews(); 
      }
    } catch (error) {
      console.error("Erro:", error);
    }
  }

  const renderTrailerModal = () => {
      if (!showModal || !trailerKey) return null;
      return (
          <div className="modal-overlay" onClick={() => setShowModal(false)}>
              <div className="modal-content">
                  <button className="modal-close" onClick={() => setShowModal(false)}>✖</button>
                  <iframe 
                      width="100%" height="100%" 
                      src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1`} 
                      title="Trailer" frameBorder="0" allowFullScreen
                  ></iframe>
              </div>
          </div>
      );
  };

  if (!movie) return <div className="loading">Carregando...</div>;

  const firstDate = new Date(movie.first_air_date || movie.release_date);
  const genresMap = movie.genres ? movie.genres.map(g => g.name).join(", ") : "";
  const providers = movie['watch/providers']?.results?.BR?.flatrate || [];
  const cast = movie.credits?.cast?.slice(0, 10) || [];

  return (
    <div className="movie-detail">
        {renderTrailerModal()}

        <div className="movie-detail--hero" style={{ backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})` }}>
            <div className="movie-detail--vertical">
                <div className="movie-detail--horizontal">
                    <div className="movie-detail--name">{movie.title || movie.name}</div>
                    
                    <div className="movie-detail--info">
                        <div className="movie-detail--points">{movie.vote_average.toFixed(1)} pontos</div>
                        <div className="movie-detail--year">{firstDate.getFullYear()}</div>
                    </div>

                    <div className="movie-detail--description">{movie.overview}</div>
                    <div className="movie-detail--genres"><strong>Gêneros:</strong> {genresMap}</div>

                    <div className="movie-detail--buttons" style={{ marginBottom: '20px' }}>
                        {trailerKey && (
                            <button className="btn-trailer" onClick={() => setShowModal(true)} style={{ backgroundColor: '#fff', color: '#000', padding: '12px 25px', borderRadius: '5px', fontWeight: 'bold', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                🎬 Trailer
                            </button>
                        )}
                        <button className="btn-mylist" onClick={handleAddMyList}>+ Minha Lista</button>
                    </div>

                    {providers.length > 0 && (
                      <div className="movie-detail--section" style={{ marginTop: '0', marginBottom: '30px' }}>
                        <p style={{ fontSize: '14px', color: '#999', marginBottom: '10px' }}>Disponível em:</p>
                        <div className="provider-list">
                          {providers.map(provider => (
                            <img key={provider.provider_id} src={`https://image.tmdb.org/t/p/w200${provider.logo_path}`} className="provider-logo" title={provider.provider_name} style={{ width: '45px', height: '45px', borderRadius: '8px' }} />
                          ))}
                        </div>
                      </div>
                    )}

                    {cast.length > 0 && (
                      <div className="movie-detail--section">
                        <h3>Elenco Principal</h3>
                        <div className="cast-list">
                          {cast.map(actor => (
                            <div key={actor.id} className="cast-item">
                                <img src={actor.profile_path ? `https://image.tmdb.org/t/p/w200${actor.profile_path}` : "https://via.placeholder.com/200x300?text=Sem+Foto"} alt={actor.name} />
                                <span>{actor.name}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="movie-detail--review-area">
                        <h3>Deixe sua avaliação</h3>
                        <form onSubmit={handleSubmitReview}>
                           <div className="star-rating">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <span key={star} className={star <= rating ? "star filled" : "star"} onClick={() => setRating(star)}>★</span>
                              ))}
                           </div>
                           <textarea placeholder="O que você achou?" value={comment} onChange={e => setComment(e.target.value)} />
                           <button type="submit" className="btn-send-review">Enviar Avaliação</button>
                        </form>
                    </div>

                    <div className="movie-detail--section" style={{ paddingBottom: "50px" }}>
                        <h3>Comentários da Comunidade</h3>
                        {reviewsList.length === 0 ? (
                            <p style={{ color: "#999", fontStyle: "italic" }}>Nenhum comentário ainda. Seja o primeiro!</p>
                        ) : (
                            <div style={{ display: "flex", flexDirection: "column", gap: "15px", maxWidth: "600px" }}>
                                {reviewsList.map((rev) => (
                                    <div key={rev.id} style={{ 
                                        background: "rgba(20, 20, 20, 0.8)", 
                                        padding: "15px", 
                                        borderRadius: "6px", 
                                        borderLeft: "4px solid #00E0E0" 
                                    }}>
                                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "5px", alignItems: "center" }}>
                                            <div>
                                                <strong style={{ color: "#00E0E0", fontSize: "1.1em", marginRight: "10px" }}>{rev.usuario}</strong>
                                                <span style={{ color: "#ffd700" }}>{"★".repeat(rev.nota)}</span>
                                            </div>

                                            {user && (user.id === rev.user_id || user.nome === rev.usuario) && (
                                                <div style={{ display: "flex", gap: "10px" }}>
                                                    {editingId === rev.id ? (
                                                        <>
                                                            <button onClick={() => handleSaveEdit(rev.id)} style={{color: "#4caf50", background: "none", border: "none", cursor: "pointer", fontWeight: "bold"}}>Salvar</button>
                                                            <button onClick={() => setEditingId(null)} style={{color: "#f44336", background: "none", border: "none", cursor: "pointer"}}>Cancelar</button>
                                                        </>
                                                    ) : (
                                                        <>
                                                            <button onClick={() => handleStartEdit(rev)} title="Editar" style={{cursor: "pointer", background: "none", border: "none", fontSize: "16px"}}>✏️</button>
                                                            <button onClick={() => handleDeleteReview(rev.id)} title="Excluir" style={{cursor: "pointer", background: "none", border: "none", fontSize: "16px"}}>🗑️</button>
                                                        </>
                                                    )}
                                                </div>
                                            )}
                                        </div>

                                        {editingId === rev.id ? (
                                            <textarea 
                                                value={editText} 
                                                onChange={(e) => setEditText(e.target.value)}
                                                style={{ width: "100%", marginTop: "10px", padding: "8px", borderRadius: "4px" }}
                                            />
                                        ) : (
                                            <>
                                                <p style={{ color: "#ddd", margin: "5px 0" }}>{rev.comentario}</p>
                                                <small style={{ color: "#777" }}>{rev.data}</small>
                                            </>
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
}