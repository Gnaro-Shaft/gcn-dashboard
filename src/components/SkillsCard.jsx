/*
  SkillsCard.jsx

  Nouveauté : on modifie l'état ET on sauvegarde
  dans localStorage en même temps.
*/

import { useState } from "react";
import { cardStyle, titleStyle } from "./cardStyles";

const SKILLS = [
  { id: "python", label: "Python" },
  { id: "javascript", label: "JavaScript" },
  { id: "react", label: "React" },
  { id: "react_native", label: "React Native" },
  { id: "nodejs", label: "Node.js" },
  { id: "mongodb", label: "MongoDB" },
  { id: "ia", label: "IA / Formation" },
];

function SkillsCard() {
  /*
    On initialise l'état avec les valeurs du localStorage.
    
    () => { ... } = "initializer function" :
    React l'appelle UNE SEULE FOIS au démarrage.
    Utile quand l'initialisation est un peu lourde
    (lire localStorage pour chaque skill).
  */
  const [skills, setSkills] = useState(() => {
    return SKILLS.map((s) => ({
      ...s, // spread : copie id et label
      pct: parseInt(localStorage.getItem(s.id) || "0"),
    }));
  });

  /*
    Met à jour un skill par son id.
    On ne modifie JAMAIS le state directement :
    ❌ skills[0].pct = 60       → React ne re-affiche pas
    ✅ setSkills(nouveau tableau) → React re-affiche
  */
  function updateSkill(id, delta) {
    setSkills((prev) =>
      /*
        .map() sur le state :
        - si c'est le bon skill → on le met à jour
        - sinon → on le laisse tel quel
      */
      prev.map((s) => {
        if (s.id !== id) return s; // pas le bon → inchangé

        const newPct = Math.max(0, Math.min(100, s.pct + delta));
        localStorage.setItem(id, newPct.toString()); // on sauvegarde
        return { ...s, pct: newPct }; // on retourne le skill mis à jour
      }),
    );
  }

  return (
    <div style={cardStyle}>
      <p style={titleStyle}>Progression apprentissages</p>

      {skills.map((skill) => (
        <div key={skill.id} style={skillItem}>
          {/* Nom + pourcentage */}
          <div style={skillHeader}>
            <span style={skillName}>{skill.label}</span>
            <span style={skillPct}>{skill.pct}%</span>
          </div>

          {/* La piste + la barre verte */}
          <div style={skillTrack}>
            <div style={{ ...skillBar, width: `${skill.pct}%` }}></div>
          </div>

          {/* Boutons -5 / +5 */}
          <div style={skillControls}>
            <button style={skillBtn} onClick={() => updateSkill(skill.id, -5)}>
              −5
            </button>
            <button style={skillBtn} onClick={() => updateSkill(skill.id, +5)}>
              +5
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

const skillItem = { marginBottom: "1.4rem" };
const skillHeader = {
  display: "flex",
  justifyContent: "space-between",
  marginBottom: "0.5rem",
};
const skillName = {
  fontFamily: "var(--font-mono)",
  fontSize: "0.82rem",
  color: "var(--text)",
};
const skillPct = {
  fontFamily: "var(--font-mono)",
  fontSize: "0.75rem",
  color: "var(--accent)",
};
const skillTrack = {
  height: 4,
  background: "var(--border)",
  position: "relative",
};
const skillBar = {
  height: "100%",
  background: "var(--accent)",
  boxShadow: "0 0 6px rgba(0,255,136,0.3)",
  transition: "width 0.4s ease",
};
const skillControls = {
  display: "flex",
  gap: "0.4rem",
  marginTop: "0.5rem",
  justifyContent: "flex-end",
};
const skillBtn = {
  fontFamily: "var(--font-mono)",
  fontSize: "0.7rem",
  color: "var(--muted)",
  background: "var(--bg3)",
  border: "1px solid var(--border)",
  padding: "0.15rem 0.5rem",
  cursor: "pointer",
};

export default SkillsCard;
