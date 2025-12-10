import { useEffect, useState, useContext } from "react";
import { UserContext } from "../components/UserContext";
import { useNavigate } from "react-router-dom";
import "../pages/Home.css"; 

export default function MyList() {
    const { user } = useContext(UserContext);
    const [movies, setMovies] = useState([]);
    const navigate = useNavigate();


    useEffect(() => {
        if (!user) return;

        async function fetchMyList() {
            try {
                const response = await fetch(`http://127.0.0.1:5000/mylist/${user.id}`);
                
                if (response.ok) {
                    const data = await response.json();
                    setMovies(data);
                } else {
                    console.error("Erro ao buscar lista");
                }
            } catch (error) {
                console.error("Erro de conexão:", error);
            }
        }

        fetchMyList();
    }, [user]);

    async function handleRemoveItem(movieId) {
        const confirm = window.confirm("Remover este filme da sua lista?");
        if (!confirm) return;

        try {
            const response = await fetch("http://127.0.0.1:5000/mylist", {
                method: "DELETE",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    user_id: user.id,
                    movie_id: movieId
                })
            });

            if (response.ok) {
                setMovies(prevMovies => prevMovies.filter(item => item.movie_id !== movieId));
            } else {
                const data = await response.json();
                alert("Erro ao remover: " + (data.erro || "Tente novamente."));
            }
        } catch (error) {
            console.error("Erro ao excluir:", error);
            alert("Erro de conexão com o servidor.");
        }
    }

    if (!user) {
        return (
            <div className="home-page" style={{ paddingTop: "100px", textAlign: "center", color: "white" }}>
                <h2>Faça login para ver sua lista.</h2>
            </div>
        );
    }

    return (
        <div className="home-page" style={{ paddingTop: "100px", minHeight: "100vh" }}>
            <h2 style={{ marginLeft: "30px", marginBottom: "20px" }}>Minha Lista</h2>

            {movies.length === 0 ? (
                <div style={{ marginLeft: "30px", color: "#999", marginTop: "20px" }}>
                    <p>Você ainda não adicionou nenhum filme ou série.</p>
                    <button 
                        onClick={() => navigate("/")}
                        style={{ 
                            marginTop: "15px", padding: "10px 20px", cursor: "pointer", 
                            background: "#008080", color: "white", border: "none", borderRadius: "5px", fontWeight: "bold"
                        }}
                    >
                        Voltar ao Início
                    </button>
                </div>
            ) : (
                <div className="movieRow--listarea">
                    <div className="movieRow--list" style={{ flexWrap: "wrap", display: "flex", paddingLeft: "30px", gap: "20px" }}>
                        {movies.map((item, key) => (
    
                            <div key={key} className="movieRow--item" style={{ margin: "10px", width: "150px", position: "relative" }}>
                                
                                <img 
                                    src={`https://image.tmdb.org/t/p/w300${item.poster_path}`} 
                                    alt={item.title} 
                                    style={{ width: "100%", borderRadius: "5px", cursor: "pointer", transition: "transform 0.2s" }}
                                    onClick={() => navigate(`/movie/${item.movie_id}`)}
                                    onMouseOver={(e) => e.currentTarget.style.transform = "scale(1.05)"}
                                    onMouseOut={(e) => e.currentTarget.style.transform = "scale(1)"}
                                />

                                <button 
                                    onClick={() => handleRemoveItem(item.movie_id)}
                                    title="Remover da lista"
                                    style={{
                                        position: "absolute",
                                        top: "-10px",
                                        right: "-10px",
                                        background: "red",
                                        color: "white",
                                        border: "2px solid white",
                                        borderRadius: "50%",
                                        width: "25px",
                                        height: "25px",
                                        cursor: "pointer",
                                        fontWeight: "bold",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        zIndex: 10
                                    }}
                                >
                                    ✕
                                </button>

                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}