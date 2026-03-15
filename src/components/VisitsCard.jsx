import { useState, useEffect } from "react";
import { getVisits } from "../api";
import { cardStyle, titleStyle } from "./cardStyles";

function VisitsCard() {
  const [visits, setVisits] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  /*
    useEffect ici c'est correct car on ne fait pas
    de setState synchrone — on attend la réponse
    de l'API avant d'appeler setVisits.
  */
  useEffect(() => {
    async function fetchVisits() {
      const data = await getVisits();

      if (data) {
        setVisits(data);
      } else {
        setError(true);
      }
      setLoading(false);
    }

    fetchVisits();
  }, []);

  if (loading)
    return (
      <div style={cardStyle}>
        <p style={titleStyle}>Visites du site</p>
        <p style={loadingStyle}>
          Chargement<span style={dot}></span>
        </p>
      </div>
    );

  if (error)
    return (
      <div style={cardStyle}>
        <p style={titleStyle}>Visites du site</p>
        <p style={errStyle}>⚠ Impossible de charger les visites.</p>
      </div>
    );

  return (
    <div style={cardStyle}>
      <p style={titleStyle}>Visites du site</p>

      {/* Grand compteur central */}
      <div style={display}>
        <span style={bigNum}>{visits.total}</span>
        <span style={bigLabel}>Visites totales</span>
      </div>

      {/* Stats aujourd'hui */}
      <div style={statsGrid}>
        <div style={statBox}>
          <span style={statNum}>{visits.today}</span>
          <span style={statLabel}>Aujourd'hui</span>
        </div>
        <div style={statBox}>
          <span style={statNum}>{visits.total}</span>
          <span style={statLabel}>Total</span>
        </div>
      </div>

      <p style={note}>
        💡 Ajoute le tracker sur ton site vitrine pour voir les vraies visites
        ici.
      </p>
    </div>
  );
}

const display = { textAlign: "center", padding: "1.5rem 0" };
const bigNum = {
  fontFamily: "var(--font-mono)",
  fontSize: "3.5rem",
  fontWeight: 300,
  color: "var(--accent)",
  display: "block",
  lineHeight: 1,
  marginBottom: "0.5rem",
};
const bigLabel = {
  fontFamily: "var(--font-mono)",
  fontSize: "0.72rem",
  color: "var(--muted)",
  textTransform: "uppercase",
  letterSpacing: "0.1em",
};
const statsGrid = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "1.5px",
  background: "var(--border)",
  marginTop: "1.5rem",
};
const statBox = {
  background: "var(--bg3)",
  padding: "1rem",
  textAlign: "center",
};
const statNum = {
  fontFamily: "var(--font-mono)",
  fontSize: "1.3rem",
  fontWeight: 300,
  color: "var(--text)",
  display: "block",
  marginBottom: "0.3rem",
};
const statLabel = {
  fontFamily: "var(--font-mono)",
  fontSize: "0.62rem",
  color: "var(--muted)",
  textTransform: "uppercase",
  letterSpacing: "0.08em",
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
const note = {
  fontFamily: "var(--font-mono)",
  fontSize: "0.68rem",
  color: "var(--muted)",
  marginTop: "1.2rem",
  paddingTop: "1rem",
  borderTop: "1px solid var(--border)",
  lineHeight: 1.6,
};

export default VisitsCard;
