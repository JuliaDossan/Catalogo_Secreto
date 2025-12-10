import { Link } from "react-router-dom";
import Poster from "../assets/poster.jpg";
import "../components/MovieCard.css";

export default function MovieCard({ movie }) {
  return (
    <Link to={`/movie/${movie.id}`} className="movie-link">
      <div className="movie-card">
        <img src={Poster} className="movie-img" alt={movie.title} />
        <div className="movie-info">
          <h3 className="movie-title">{movie.title}</h3>
        </div >
      </div>
    </Link>

  );
}
