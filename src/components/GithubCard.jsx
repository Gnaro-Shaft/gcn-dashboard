/*
  GithubCard.jsx

  Nouveautés React ici :
  - useState  : stocker les données récupérées
  - useEffect : lancer le fetch au chargement
*/

import { useState, useEffect } from "react";
import { cardStyle, titleStyle } from "./cardStyles";

function GithubCard() {
  /*
    3 états :
    - user  : les infos du profil GitHub
    - repos : la liste des repos
    - error : si le fetch a échoué
  */
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [error, setError] = useState(false);

  /*
    useEffect avec [] = s'exécute une seule fois
    au premier affichage du composant.
    C'est ici qu'on appelle l'API GitHub.
  */
  useEffect(() => {
    async function fetchGitHub() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch("https://api.github.com/users/Gnaro-Shaft"),
          fetch(
            "https://api.github.com/users/Gnaro-Shaft/repos?sort=updated&per_page=5",
          ),
        ]);
        const userData = await userRes.json();
        const reposData = await reposRes.json();
        setUser(userData);
        setRepos(reposData);
      } catch {
        setError(true);
      }
    }

    fetchGitHub();
  }, []); // [] = ne se relance jamais

  // Calcule le total des étoiles
  const totalStars = repos.reduce((acc, r) => acc + r.stargazers_count, 0);

  /* ---- Affichage conditionnel ---- */

  // Erreur réseau
  if (error)
    return (
      <div style={cardStyle}>
        <p style={titleStyle}>Activité GitHub</p>
        <p style={errStyle}>⚠ Impossible de charger GitHub.</p>
      </div>
    );

  // Chargement en cours (user est encore null)
  if (!user)
    return (
      <div style={cardStyle}>
        <p style={titleStyle}>Activité GitHub</p>
        <p style={loadingStyle}>
          Chargement<span style={dot}></span>
        </p>
      </div>
    );

  // Données chargées ✅
  return (
    <div style={cardStyle}>
      <p style={titleStyle}>Activité GitHub</p>

      {/* Les 4 stats */}
      <div style={statsGrid}>
        <Stat num={user.public_repos} label="Repos" />
        <Stat num={totalStars} label="Stars" />
        <Stat num={user.followers} label="Followers" />
        <Stat num={user.following} label="Following" />
      </div>

      {/* Les 5 repos récents */}
      <div style={reposList}>
        {repos.map((repo) => (
          /*
            .map() en JSX = transformer un tableau en éléments React.
            key= : obligatoire en React pour identifier chaque élément.
            Sans key → warning dans la console.
          */
          <a
            key={repo.id}
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            style={repoItem}
          >
            <span style={repoName}>{repo.name}</span>
            <span style={repoLang}>{repo.language || "—"}</span>
          </a>
        ))}
      </div>
    </div>
  );
}

/*
  Petit composant interne — une stat (chiffre + label).
  Pas besoin de le mettre dans un fichier séparé
  s'il est utilisé seulement ici.
*/
function Stat({ num, label }) {
  return (
    <div style={statBox}>
      <span style={statNum}>{num}</span>
      <span style={statLabel}>{label}</span>
    </div>
  );
}

/* ---- Styles ---- */
const statsGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(4, 1fr)",
  gap: "1.5px",
  background: "var(--border)",
  marginBottom: "1.5rem",
};
const statBox = {
  background: "var(--bg3)",
  padding: "1rem",
  textAlign: "center",
};
const statNum = {
  fontFamily: "var(--font-mono)",
  fontSize: "1.5rem",
  fontWeight: 300,
  color: "var(--accent)",
  display: "block",
  lineHeight: 1,
  marginBottom: "0.3rem",
};
const statLabel = {
  fontFamily: "var(--font-mono)",
  fontSize: "0.6rem",
  color: "var(--muted)",
  textTransform: "uppercase",
  letterSpacing: "0.08em",
};
const reposList = {
  display: "flex",
  flexDirection: "column",
  gap: "1.5px",
  background: "var(--border)",
};
const repoItem = {
  background: "var(--bg2)",
  padding: "0.85rem 1rem",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "1rem",
  textDecoration: "none",
};
const repoName = {
  fontFamily: "var(--font-mono)",
  fontSize: "0.82rem",
  color: "var(--text)",
};
const repoLang = {
  fontFamily: "var(--font-mono)",
  fontSize: "0.68rem",
  color: "var(--muted)",
  background: "var(--bg)",
  padding: "0.2rem 0.5rem",
  border: "1px solid var(--border)",
};
const loadingStyle = {
  fontFamily: "var(--font-mono)",
  fontSize: "0.8rem",
  color: "var(--muted)",
  textAlign: "center",
  padding: "1.5rem",
};
const dot = {
  display: "inline-block",
  width: 6,
  height: 6,
  borderRadius: "50%",
  background: "var(--accent)",
  marginLeft: 8,
  verticalAlign: "middle",
};
const errStyle = {
  fontFamily: "var(--font-mono)",
  fontSize: "0.8rem",
  color: "var(--danger)",
  padding: "1rem",
};

export default GithubCard;
