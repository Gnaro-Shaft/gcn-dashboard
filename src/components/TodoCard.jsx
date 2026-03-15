/*
  TodoCard.jsx

  Nouveautés :
  - Gérer une liste dynamique avec useState
  - Ajouter / cocher / supprimer sans toucher au DOM
*/

import { useState } from "react";
import { cardStyle, titleStyle } from "./cardStyles";

function TodoCard() {
  /*
    Initialisation depuis localStorage.
    Même pattern que SkillsCard :
    la fonction () => {...} est appelée une seule fois.
  */
  const [tasks, setTasks] = useState(() => {
    return JSON.parse(localStorage.getItem("tasks") || "[]");
  });

  const [input, setInput] = useState("");

  /*
    Sauvegarde ET met à jour l'état en même temps.
    On crée cette fonction utilitaire pour ne pas
    répéter localStorage.setItem partout.
  */
  function saveTasks(newTasks) {
    localStorage.setItem("tasks", JSON.stringify(newTasks));
    setTasks(newTasks);
  }

  // Ajoute une tâche
  function addTask() {
    const text = input.trim();
    if (!text) return;

    const newTasks = [
      ...tasks, // spread : copie toutes les tâches existantes
      { id: Date.now(), text, done: false },
    ];
    saveTasks(newTasks);
    setInput(""); // vide le champ
  }

  // Coche / décoche
  function toggleTask(id) {
    saveTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  // Supprime
  function deleteTask(id) {
    saveTasks(tasks.filter((t) => t.id !== id));
  }

  // Nombre de tâches restantes
  const remaining = tasks.filter((t) => !t.done).length;

  return (
    <div style={cardStyle}>
      <p style={titleStyle}>Objectifs</p>

      {/* Champ + bouton */}
      <div style={form}>
        <input
          style={inputStyle}
          type="text"
          placeholder="Nouvel objectif..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTask()}
        />
        <button style={addBtn} onClick={addTask}>
          + Ajouter
        </button>
      </div>

      {/* Liste vide */}
      {tasks.length === 0 && (
        <p style={emptyStyle}>Aucun objectif pour l'instant.</p>
      )}

      {/* Liste des tâches */}
      <div style={list}>
        {tasks.map((task) => (
          <div key={task.id} style={taskItem}>
            {/* Checkbox */}
            <input
              type="checkbox"
              checked={task.done}
              onChange={() => toggleTask(task.id)}
              style={checkbox}
            />

            {/* Texte — barré si done */}
            <span
              style={{
                ...taskText,
                textDecoration: task.done ? "line-through" : "none",
                color: task.done ? "var(--muted)" : "var(--text)",
              }}
            >
              {task.text}
            </span>

            {/* Bouton supprimer */}
            <button style={deleteBtn} onClick={() => deleteTask(task.id)}>
              ✕
            </button>
          </div>
        ))}
      </div>

      {/* Compteur */}
      {tasks.length > 0 && (
        <p style={footer}>
          <span style={{ color: "var(--accent)" }}>{remaining}</span> objectif
          {remaining > 1 ? "s" : ""} restant{remaining > 1 ? "s" : ""}
        </p>
      )}
    </div>
  );
}

const form = { display: "flex", gap: "0.6rem", marginBottom: "1.2rem" };
const inputStyle = {
  flex: 1,
  background: "var(--bg3)",
  border: "1px solid var(--border)",
  color: "var(--text)",
  fontFamily: "var(--font-mono)",
  fontSize: "0.82rem",
  padding: "0.6rem 0.8rem",
  outline: "none",
};
const addBtn = {
  fontFamily: "var(--font-mono)",
  fontSize: "0.78rem",
  background: "var(--accent)",
  color: "#000",
  border: "none",
  padding: "0.6rem 1rem",
  cursor: "pointer",
  fontWeight: 500,
  whiteSpace: "nowrap",
};
const list = {
  display: "flex",
  flexDirection: "column",
  gap: "1.5px",
  background: "var(--border)",
};
const taskItem = {
  display: "flex",
  alignItems: "center",
  gap: "0.8rem",
  background: "var(--bg2)",
  padding: "0.85rem 1rem",
};
const checkbox = {
  width: 16,
  height: 16,
  cursor: "pointer",
  accentColor: "var(--accent)",
  flexShrink: 0,
};
const taskText = {
  flex: 1,
  fontFamily: "var(--font-mono)",
  fontSize: "0.82rem",
  transition: "all 0.2s",
};
const deleteBtn = {
  fontFamily: "var(--font-mono)",
  fontSize: "0.7rem",
  color: "var(--muted)",
  background: "none",
  border: "none",
  cursor: "pointer",
  padding: "0.2rem 0.4rem",
};
const emptyStyle = {
  fontFamily: "var(--font-mono)",
  fontSize: "0.8rem",
  color: "var(--muted)",
  textAlign: "center",
  padding: "1.5rem",
  border: "1px dashed var(--border)",
};
const footer = {
  fontFamily: "var(--font-mono)",
  fontSize: "0.7rem",
  color: "var(--muted)",
  marginTop: "0.8rem",
  textAlign: "right",
};

export default TodoCard;
