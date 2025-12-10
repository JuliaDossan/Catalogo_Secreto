import { useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import Logo from "../assets/logo.png";
import Perfil from "../assets/perfil.png";
import { UserContext } from "./UserContext";
import "../components/Navbar.css";
import { Link } from "react-router-dom";

export default function Navbar({
  toggleMenu,
  openUserMenu,
  closeUserMenu,
  isUserMenuOpen,
}) {
  const { user } = useContext(UserContext);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (!search) return;
    navigate(`/search?q=${search}`);
    setSearch("");
  };

  const handleUserButtonClick = () => {
    if (isUserMenuOpen) {
      closeUserMenu();
    } else {
      openUserMenu();
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <button className="hamburger-btn" onClick={toggleMenu}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="white"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/></svg>
        </button>
        <Link to="/" className="logo-link">
          <img src={Logo} alt="Catálogo Secreto" className="logo-img" />
        </Link>
      </div>

      <div className="navbar-center">
        <form className="search-box" onSubmit={handleSearch}>
            <input 
              type="text" 
              placeholder="Títulos, gente e gêneros" 
              onChange={(e) => setSearch(e.target.value)}
              value={search}
            />
            <button type="submit">🔍</button>
        </form>
      </div>

      <div className="navbar-right">
        <Link to="/about" className="nav-link">Sobre Nos</Link>
        
        <div className="user-profile-container" onClick={handleUserButtonClick}>
            <img src={Perfil}  alt="Perfil" className="user-avatar"/>
            <span className="arrow-down">▼</span>
        </div>
      </div>
    </nav>
  );
}