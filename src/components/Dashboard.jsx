/*
  Dashboard.jsx — Composant principal du dashboard

  Props : onLogout → fonction appelée quand
          on clique sur "Déconnexion"
*/

import { useEffect } from "react";
import GithubCard from "./GithubCard";
import SkillsCard from "./SkillsCard";
import TodoCard from "./TodoCard";
import VisitsCard from "./VisitsCard";

function Dashboard({ onLogout }) {
  /*
    useEffect(() => { ... }, [])
    → s'exécute UNE SEULE FOIS au premier affichage.
    C'est l'équivalent React de "faire quelque chose au chargement".
    Le [] vide = "pas de dépendances = ne se relance jamais".
  */
  useEffect(() => {
    document.title = "Dashboard — GCN";
  }, []);

  return (
    <div style={styles.wrapper}>
      {/* Barre de navigation */}
      <nav style={styles.nav}>
        <div style={styles.navLeft}>
          <span style={styles.logo}>GCN.dev</span>
          <span style={styles.navTitle}>// dashboard</span>
        </div>
        <button style={styles.logout} onClick={onLogout}>
          Déconnexion
        </button>
      </nav>

      {/* Grille de 4 cartes */}
      <main style={styles.content}>
        <div style={styles.grid}>
          <GithubCard />
          <SkillsCard />
          <TodoCard />
          <VisitsCard />
        </div>
      </main>
    </div>
  );
}

const styles = {
  wrapper: { minHeight: "100vh", background: "var(--bg)" },
  nav: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "1.2rem 3rem",
    background: "var(--bg2)",
    borderBottom: "1px solid var(--border)",
    position: "sticky",
    top: 0,
    zIndex: 10,
  },
  navLeft: { display: "flex", alignItems: "center", gap: "1rem" },
  logo: {
    fontFamily: "var(--font-mono)",
    fontSize: "0.85rem",
    color: "var(--accent)",
  },
  navTitle: {
    fontFamily: "var(--font-mono)",
    fontSize: "0.78rem",
    color: "var(--muted)",
  },
  logout: {
    fontFamily: "var(--font-mono)",
    fontSize: "0.72rem",
    color: "var(--muted)",
    background: "none",
    border: "1px solid var(--border)",
    padding: "0.4rem 1rem",
    cursor: "pointer",
  },
  content: { padding: "3rem" },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "1.5px",
    background: "var(--border)",
  },
};

export default Dashboard;
