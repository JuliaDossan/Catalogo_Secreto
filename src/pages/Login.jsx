import { useContext, useState } from "react";
import { UserContext } from "../components/UserContext";
import { useNavigate } from "react-router-dom";
import "../styles.css";

export default function Login() {
  const { setUser } = useContext(UserContext);
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const navigate = useNavigate();

  async function handleLogin(e) {
    e.preventDefault();

    if (!email || !senha) {
      alert("Preencha e-mail e senha.");
      return;
    }

    try {
      const response = await fetch("http://127.0.0.1:5000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, senha }),
      });

      const dados = await response.json();

      if (response.ok) {
        setUser(dados.user);
        alert("Bem-vindo(a), " + dados.user.nome + "!");
        navigate("/");
      } else {
        alert("Erro: " + dados.erro);
      }

    } catch (error) {
      console.error("Erro no login:", error);
      alert("Erro ao conectar com o servidor.");
    }
  }

  return (
    <div className="login-wrapper">
      <div className="login-container">
        <h2 className="login-title">Conecte-se</h2>
        
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <input
              type="email"
              placeholder="E-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
            />
          </div>
          
          <div className="form-group">
            <input
              type="password"
              placeholder="Senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn-login">
            Entrar
          </button>
        </form>

        <div className="login-footer">
            <p>Ainda não tem conta?</p>
            <button 
                type="button" 
                className="btn-secondary"
                onClick={() => navigate("/cadastrar")}
            >
                Criar conta agora
            </button>
        </div>

      </div>
    </div>
  );
}