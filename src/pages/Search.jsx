import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import "./Home.css"; 

const API_KEY = "126a842145c83dbd35d96c41e789f95d"; 

export default function Search() {
    const [searchParams] = useSearchParams();
    const [movies, setMovies] = useState([]);
    const navigate = useNavigate();
    const query = searchParams.get("q");

    useEffect(() => {
        const getSearchedMovies = async () => {
            if (!query) return;
            const url = `https://api.themoviedb.org/3/search/multi?api_key=${API_KEY}&language=pt-BR&query=${query}`;
            
            try {
                const res = await fetch(url);
                const data = await res.json();
                const results = data.results?.filter(item => item.poster_path) || [];
                setMovies(results);
            } catch (error) {
                console.error("Erro na busca:", error);
            }
        };

        getSearchedMovies();
    }, [query]);

    return (
        <div className="home-page" style={{ paddingTop: "100px" }}>
            <h2 style={{ marginLeft: "30px" }}>
                Resultados para: <span style={{ color: "#e50914" }}>{query}</span>
            </h2>

            {movies.length === 0 && (
                <div className="loading" style={{ marginLeft: "30px", color: "#999" }}>
                    Nenhum resultado encontrado...
                </div>
            )}

            <div className="movieRow--listarea">
                <div className="movieRow--list" style={{ flexWrap: "wrap", display: "flex", justifyContent: "center" }}>
                    {movies.map((movie) => (
                        <div key={movie.id} className="movieRow--item" style={{ margin: "10px", width: "150px" }}>
                            <img 
                                src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`} 
                                alt={movie.title || movie.name} 
                                style={{ width: "100%", borderRadius: "5px", cursor: "pointer", transition: "transform 0.2s" }}
                                onClick={() => navigate(`/movie/${movie.id}`)}
                                onMouseOver={(e) => e.currentTarget.style.transform = "scale(1.1)"}
                                onMouseOut={(e) => e.currentTarget.style.transform = "scale(1)"}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}