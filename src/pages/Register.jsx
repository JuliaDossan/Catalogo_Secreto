import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles.css"; 

export default function Register() {
  const navigate = useNavigate();

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmar, setConfirmar] = useState("");

  async function handleRegister(e) {
    e.preventDefault();

    if (!nome || !email || !senha || !confirmar) {
      alert("Preencha todos os campos.");
      return;
    }

    if (senha !== confirmar) {
      alert("As senhas não coincidem.");
      return;
    }
    try {
      const response = await fetch("http://127.0.0.1:5000/usuarios", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nome: nome,
          email: email,
          senha: senha,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        alert("Conta criada com sucesso!");
        navigate("/login");
      } else {
        alert(data.erro || "Erro ao criar conta.");
      }
    } catch (error) {
      console.error("Erro:", error);
      alert("Erro ao conectar com o servidor.");
    }
  }

  return (
    <div className="login-wrapper">
      <div className="login-container">
        <h2 className="login-title">Criar Conta</h2>
        
        <form onSubmit={handleRegister}>
          
          <div className="form-group">
            <input
              type="text"
              placeholder="Nome completo"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              required
            />
          </div>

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

          <div className="form-group">
            <input 
              type="password" 
              placeholder="Confirmar senha" 
              value={confirmar}
              onChange={(e) => setConfirmar(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn-login">
            Cadastrar
          </button>
        </form>

        <div className="login-footer">
            <p>Já possui uma conta?</p>
            <button 
                type="button" 
                className="btn-secondary"
                onClick={() => navigate("/login")}
            >
                Entrar agora
            </button>
        </div>

      </div>
    </div>
  );
}