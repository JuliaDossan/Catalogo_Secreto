import { useContext, useState } from "react";
import { UserContext } from "../context/UserContext"; 

export default function CommentList({ comments, setComments }) {
  const { user } = useContext(UserContext); 
  const [editText, setEditText] = useState("");    


  async function handleDelete(commentId) {
    const confirm = window.confirm("Deseja realmente excluir este comentário?");
    if (!confirm) return;

    try {
      const response = await fetch(`http://127.0.0.1:5000/comments/${commentId}`, {
        method: "DELETE",
      });

      if (response.ok) {
        setComments(comments.filter((c) => c.id !== commentId));
      } else {
        alert("Erro ao excluir.");
      }
    } catch (error) {
      console.error("Erro:", error);
    }
  }

  function handleStartEdit(comment) {
    setEditingId(comment.id);
    setEditText(comment.text); 
  }

  async function handleSaveEdit(commentId) {
    try {
      const response = await fetch(`http://127.0.0.1:5000/comments/${commentId}`, {
        method: "PUT", 
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: editText }), 
      });

      if (response.ok) {
       
        setComments(comments.map((c) => 
          c.id === commentId ? { ...c, text: editText } : c
        ));
        setEditingId(null); 
      } else {
        alert("Erro ao editar.");
      }
    } catch (error) {
      console.error("Erro:", error);
    }
  }

  return (
    <div style={{ marginTop: "30px" }}>
      <h4 style={{ color: "#fff", marginBottom: "15px" }}>Comentários ({comments.length})</h4>

      {comments.length === 0 && <p style={{ color: "#999" }}>Seja o primeiro a comentar!</p>}

      {comments.map((c) => (
        <div key={c.id} className="card-comment" style={{ 
            background: "#1c7476", 
            padding: "15px", 
            marginBottom: "15px", 
            borderRadius: "6px",
            borderLeft: "4px solid #00E0E0",
            position: "relative" 
        }}>
          
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
            
            <strong style={{ color: "#00E0E0", fontSize: "14px" }}>
                {c.user} 
            </strong>

            {user && user.email === c.email && (
              <div style={{ display: "flex", gap: "10px" }}>
  
                {editingId === c.id ? (
                    <>
                        <button onClick={() => handleSaveEdit(c.id)} style={btnStyleSuccess}>Salvar</button>
                        <button onClick={() => setEditingId(null)} style={btnStyleCancel}>Cancelar</button>
                    </>
                ) : (
                    <>
                        <button onClick={() => handleStartEdit(c)} style={btnStyleIcon} title="Editar">✏️</button>
                        <button onClick={() => handleDelete(c.id)} style={btnStyleIcon} title="Excluir">🗑️</button>
                    </>
                )}
              </div>
            )}
          </div>
          {editingId === c.id ? (
            <textarea
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                style={{ 
                    width: "100%", 
                    padding: "8px", 
                    borderRadius: "4px", 
                    border: "none", 
                    minHeight: "60px"
                }}
            />
          ) : (
            <p style={{ color: "#F0F0F0", margin: 0, lineHeight: "1.5" }}>{c.text}</p>
          )}

        </div>
      ))}
    </div>
  );
}

// Estilos rápidos para os botões (você pode colocar no CSS)
const btnStyleIcon = {
    background: "none", 
    border: "none", 
    cursor: "pointer", 
    fontSize: "16px",
    opacity: 0.8,
    transition: "transform 0.2s"
};

const btnStyleSuccess = {
    background: "#28a745", 
    color: "white", 
    border: "none", 
    padding: "5px 10px", 
    borderRadius: "4px", 
    cursor: "pointer",
    fontSize: "12px"
};

const btnStyleCancel = {
    background: "#dc3545", 
    color: "white", 
    border: "none", 
    padding: "5px 10px", 
    borderRadius: "4px", 
    cursor: "pointer", 
    fontSize: "12px"
};