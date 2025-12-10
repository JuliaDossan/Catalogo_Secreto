import { Link } from "react-router-dom";
import { useContext, useState } from "react";
import { UserContext } from "./UserContext";
import "../components/UserMenu.css";

export default function UserMenu({ isOpen, onClose }) {
  const { user, logout } = useContext(UserContext);
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [senhaAtual, setSenhaAtual] = useState("");
  const [novaSenha, setNovaSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");

  const handleLogout = () => {
    logout();
    onClose();
  };

  async function handleSavePassword() {
    if (!senhaAtual || !novaSenha || !confirmarSenha) {
      alert("Preencha todos os campos.");
      return;
    }

    if (novaSenha !== confirmarSenha) {
      alert("A nova senha e a confirmação não batem.");
      return;
    }

    try {
      const response = await fetch(`http://127.0.0.1:5000/usuarios/${user.id}/senha`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          senha_atual: senhaAtual,
          nova_senha: novaSenha
        })
      });

      const data = await response.json();

      if (response.ok) {
        alert("Sucesso: " + data.mensagem);
        setSenhaAtual("");
        setNovaSenha("");
        setConfirmarSenha("");
        setShowChangePassword(false);
      } else {
        alert("Erro: " + (data.erro || "Falha ao alterar senha"));
      }
    } catch (error) {
      console.error("Erro:", error);
      alert("Erro de conexão com o servidor.");
    }
  }

  if (!isOpen) return null;

  return (
    <>
      {isOpen && <div className="menu-overlay" onClick={onClose}></div>}
      <div className={`user-menu ${isOpen ? "open" : ""}`}>
        <button className="close-user-menu" onClick={onClose}>✕</button>

        <div className="user-header">
          <h3> {user?.nome || "Usuário"}</h3>
        </div>

        <div className="divider"></div>

        <div className="menu-options">
          <ul>
            <li>
              <span className="menu-label">E-mail</span>
              <p className="menu-value">{user?.email || "sem e-mail"}</p>
            </li>
            <li>
              <button
                type="button"
                className="link-button"
                onClick={() => setShowChangePassword((prev) => !prev)}
              >
                Alterar Senha
              </button>
            </li>
            <li>
              <Link to="/mylist" onClick={onClose}>
                Minha Lista
              </Link>
            </li>
          </ul>
        </div>

        {showChangePassword && (
          <>
            <div className="divider"></div>

            <div className="change-pass">
              <label>Senha Atual</label>
              <input 
                type="password" 
                placeholder="Sua senha antiga" 
                value={senhaAtual}
                onChange={(e) => setSenhaAtual(e.target.value)}
              />

              <label>Nova Senha</label>
              <input 
                type="password" 
                placeholder="Digite sua nova senha" 
                value={novaSenha}
                onChange={(e) => setNovaSenha(e.target.value)}
              />

              <label>Confirmar Senha</label>
              <input 
                type="password" 
                placeholder="Confirme sua senha" 
                value={confirmarSenha}
                onChange={(e) => setConfirmarSenha(e.target.value)}
              />

              <button className="confirm-btn" onClick={handleSavePassword}>
                Confirmar
              </button>
            </div>
          </>
        )}

        <div className="divider"></div>

        <button className="logout-btn" onClick={handleLogout}>
          Sair
        </button>
      </div>
    </>
  );
}