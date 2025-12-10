import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../pages/Home.css"; 

// Mapeamento de SLUG (url) para ID da API
const genres = {
    "acao": 28, "aventura": 12, "animacao": 16, "comedia": 35,
    "crime": 80, "documentario": 99, "drama": 18, "familia": 10751,
    "fantasia": 14, "historia": 36, "terror": 27, "musica": 10402,
    "misterio": 9648, "romance": 10749, "ficcao-cientifica": 878,
    "cinema-tv": 10770, "suspense": 53, "guerra": 10752, "faroeste": 37
};

// Mapeamento para o Título Bonito na tela
const genreTitles = {
    "acao": "Ação", "aventura": "Aventura", "animacao": "Animação", "comedia": "Comédia",
    "crime": "Crime", "documentario": "Documentário", "drama": "Drama", "familia": "Família",
    "fantasia": "Fantasia", "historia": "História", "terror": "Terror", "musica": "Música",
    "misterio": "Mistério", "romance": "Romance", "ficcao-cientifica": "Ficção Científica",
    "cinema-tv": "Cinema e TV", "suspense": "Suspense", "guerra": "Guerra", "faroeste": "Faroeste"
};

export default function Category() {
    const { categoryName } = useParams(); 
    const [movies, setMovies] = useState([]);
    const navigate = useNavigate();

    // Limpa a string para garantir que "Ação" vire "acao"
    const slug = categoryName ? categoryName.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, "") : "";

    useEffect(() => {
        const loadCategory = async () => {
            const genreId = genres[slug];

            if (genreId) {
                setMovies([]); // Limpa lista antiga enquanto carrega

                const API_KEY = "126a842145c83dbd35d96c41e789f95d"; 
                const url = `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=${genreId}&language=pt-BR`;
                
                try {
                    const req = await fetch(url);
                    const json = await req.json();
                    setMovies(json.results || []);
                } catch (error) {
                    console.error("Erro ao buscar filmes:", error);
                }
            }
        };
        loadCategory();
    }, [slug]); 

    const displayTitle = genreTitles[slug] || categoryName;
    const genreId = genres[slug];

    return (
        <div className="home-page" style={{ paddingTop: "100px", minHeight: "100vh" }}>
            
            {/* Título da Categoria */}
            <h2 style={{ marginLeft: "30px", marginBottom: "20px" }}>
                Categoria: <span style={{ color: "#00E0E0" }}>{displayTitle}</span> {/* Mudei para Teal Claro */}
            </h2>
            
            {/* Aviso se a categoria não existir */}
            {!genreId && (
                <div style={{ marginLeft: "30px", color: "#999" }}>
                    Categoria não encontrada.
                </div>
            )}

            {/* Loading */}
            {genreId && movies.length === 0 && (
                <div className="loading" style={{ marginLeft: "30px" }}>
                    Carregando filmes de {displayTitle}...
                </div>
            )}

            {/* Lista de Filmes */}
            <div className="movieRow--listarea">
                <div className="movieRow--list" style={{ 
                    flexWrap: "wrap", 
                    display: "flex", 
                    justifyContent: "center", 
                    gap: "20px",  /* Espaçamento melhor entre os filmes */
                    padding: "20px"
                }}>
                    {movies.map((movie, key) => (
                        <div key={key} className="movieRow--item" style={{ width: "150px" }}>
                            <img 
                                src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`} 
                                alt={movie.title} 
                                style={{ 
                                    width: "100%", 
                                    borderRadius: "5px", 
                                    cursor: "pointer", 
                                    transition: "all 0.3s ease",
                                    boxShadow: "0 4px 8px rgba(0,0,0,0.3)"
                                }}
                                onClick={() => navigate(`/movie/${movie.id}`)}
                                // Efeito de Zoom manual (ou idealmente via CSS class :hover)
                                onMouseOver={(e) => {
                                    e.currentTarget.style.transform = "scale(1.1)";
                                    e.currentTarget.style.zIndex = "99";
                                }}
                                onMouseOut={(e) => {
                                    e.currentTarget.style.transform = "scale(1)";
                                    e.currentTarget.style.zIndex = "1";
                                }}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}