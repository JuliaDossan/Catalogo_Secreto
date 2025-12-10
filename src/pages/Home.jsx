import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"; 
import { categories, getMovies } from "../api";
import "./Home.css";

export default function Home() {
  const [movieLists, setMovieLists] = useState([]);
  const navigate = useNavigate(); 

  useEffect(() => {
    const loadAllMovies = async () => {
      const list = await Promise.all(
        categories.map(async (category) => {
          const data = await getMovies(category.path);
          return {
            slug: category.name,
            title: category.title,
            items: data.results,
          };
        })
      );
      setMovieLists(list);
    };

    loadAllMovies();
  }, []);

  return (
    <div className="home-page">
      <div className="lists-container" style={{ marginTop: "50px", padding: "20px" }}>
        {movieLists.map((item, key) => (
          <div key={key} className="movieRow">
            <h2>{item.title}</h2>
            <div className="movieRow--listarea">
              <div className="movieRow--list" style={{ display: "flex", overflowX: "auto" }}>
                {item.items && item.items.length > 0 && item.items.map((movie, key2) => (
                  <div key={key2} className="movieRow--item" style={{ minWidth: "150px", margin: "5px" }}>
                    <img 
                      src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`} 
                      alt={movie.original_title} 
                      style={{ width: "100%", borderRadius: "5px", cursor: "pointer" }}
                      onClick={() => navigate(`/movie/${movie.id}`)} 
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}