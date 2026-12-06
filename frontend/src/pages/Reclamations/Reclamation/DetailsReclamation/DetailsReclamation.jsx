import { useState } from "react";
import styles from "./DetailsReclamation.module.css";
import { statuts } from "../../../data/statutsReclamation.js";

function DetailsReclamation(props) {
  const [statut, setStatut] = useState(props.reclamation.status);

  const recue = new Date(props.reclamation.createdAt).toLocaleString("fr-FR");
  const modifiee = new Date(props.reclamation.updatedAt).toLocaleString("fr-FR");

  function handleSubmit(e) {
    e.preventDefault();

    // Rien à enregistrer si le statut n'a pas changé
    if (statut === props.reclamation.status) {
      props.onFermer();
      return;
    }
    props.onEnregistrer(statut);
  }

  return (
    <div className={styles.overlay}>
      <form className={styles.popup} onSubmit={handleSubmit}>
        <h3>{props.reclamation.subject}</h3>

        <div className={styles.infos}>
          <p><strong>Envoyée par :</strong> {props.reclamation.authorName} ({props.reclamation.authorRole})</p>
          <p><strong>E-mail :</strong> {props.reclamation.authorEmail}</p>
          <p><strong>Reçue le :</strong> {recue}</p>
          <p><strong>Dernière mise à jour :</strong> {modifiee}</p>
        </div>

        <div className={styles.message}>
          <strong>Message :</strong>
          <p>{props.reclamation.message}</p>
        </div>

        <div className={styles.formGroup}>
          <label>Statut de traitement : </label>
          <select value={statut} onChange={(e) => setStatut(e.target.value)}>
            {statuts.map((s) => (
              <option key={s.valeur} value={s.valeur}>{s.libelle}</option>
            ))}
          </select>
        </div>

        <div className={styles.buttons}>
          <button type="submit" className={styles.submitButton}>Mettre à jour le statut</button>
          <button type="button" className={styles.resetButton} onClick={props.onFermer}>Fermer</button>
        </div>
      </form>
    </div>
  );
}

export default DetailsReclamation;