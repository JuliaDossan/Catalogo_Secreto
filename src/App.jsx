import { useContext, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { UserProvider, UserContext } from "./components/UserContext";

import Navbar from "./components/Navbar";
import SideMenu from "./components/SideMenu";
import UserMenu from "./components/UserMenu";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Category from "./pages/Category";
import MovieDetail from "./pages/MovieDetail";
import Login from "./pages/Login";
import Register from "./pages/Register";
import About from "./pages/About";
import MyList from "./pages/MyList";
import WelcomePage from "./pages/WelcomePage";
import Search from "./pages/Search"; 

function AppInner() {
  const { user } = useContext(UserContext);

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMenuOpen(false);
  const openUserMenu = () => setIsUserMenuOpen(true);
  const closeUserMenu = () => setIsUserMenuOpen(false);

  return (
    <>
      {user && (
        <>
          <Navbar
            toggleMenu={toggleMenu}
            openUserMenu={openUserMenu}
            closeUserMenu={closeUserMenu}
            isUserMenuOpen={isUserMenuOpen}
          />

          <SideMenu open={isMenuOpen} onClose={closeMenu} />
          <UserMenu isOpen={isUserMenuOpen} onClose={closeUserMenu} />
        </>
      )}

      <Routes>
        <Route path="/" element={user ? <Navigate to="/home" replace /> : <WelcomePage />} />
        <Route path="/login" element={user ? <Navigate to="/home" replace /> : <Login />} />
        <Route path="/cadastrar" element={user ? <Navigate to="/home" replace /> : <Register />} />

        {/* Rotas Protegidas */}
        <Route path="/home" element={user ? <Home /> : <Navigate to="/login" replace />} />
        <Route path="/category/:categoryName" element={user ? <Category /> : <Navigate to="/login" replace />} />
        <Route path="/movie/:id" element={user ? <MovieDetail /> : <Navigate to="/login" replace />} />
        <Route path="/about" element={user ? <About /> : <Navigate to="/login" replace />} />
        <Route path="/mylist" element={user ? <MyList /> : <Navigate to="/login" replace />} />
        <Route path="/search" element={user ? <Search /> : <Navigate to="/login" replace />} />
      </Routes>

      {user && <Footer />}
    </>
  );
}

export default function App() {
  return (
    <UserProvider>
      <AppInner />
    </UserProvider>
  );
}