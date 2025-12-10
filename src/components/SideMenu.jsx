import { Link } from 'react-router-dom';
import "../components/SideMenu.css";

export default function SideMenu({ open, onClose }) {
    const categories = [
        "Ação",
        "Animação",
        "Aventura",
        "Comédia",
        "Drama",
        "Fantasia",
        "Ficção Científica",
        "Romance",
        "Suspense",
        "Terror",
    ];

    if (!open) return null; 

    return (
        <>
            <div className="menu-overlay" onClick={onClose}></div>
            <div className={`side-menu ${open ? "open" : ""}`}>
                <button className="close-btn" onClick={onClose}>
                    ✕
                </button>

                <Link to="/home" onClick={onClose} className="menu-home">
                    Início
                </Link>

                <ul>
                    {categories.map((cat) => (
                        <li key={cat}>
                            <Link to={`/category/${cat}`} onClick={onClose}>
                                {cat}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </>
    );
}