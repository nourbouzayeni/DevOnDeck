import { useState } from "react";
import styles from "./Offre.module.css";

function Offre(props) {
  const [afficher, setAfficher] = useState(false);

  function swap() {
    setAfficher(!afficher);
  }

  const competences = props.competences
    ? props.competences.split(",").map((c) => c.trim()).filter(Boolean)
    : [];

  const infos = [props.lieu, props.contrat, props.mode].filter(Boolean).join(" · ");

  return (
    <div className={styles.offre}>
      <h2 className={styles.titre}>{props.titre}</h2>
      {props.entreprise && <p className={styles.entreprise}>{props.entreprise}</p>}
      <p className={styles.infos}>{infos || "Informations non précisées"}</p>

      <div className={styles.competences}>
        {competences.map((c) => (
          <span key={c}>{c}</span>
        ))}
      </div>

      {afficher && <p className={styles.description}>{props.description}</p>}

      <button onClick={swap}>
        {afficher ? "Masquer la description" : "Afficher la description"}
      </button>

      <div className={styles.actions}>{props.children}</div>
    </div>
  );
}

export default Offre;