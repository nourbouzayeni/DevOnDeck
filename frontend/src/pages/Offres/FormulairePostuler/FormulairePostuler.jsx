import { useState } from "react";
import styles from "./FormulairePostuler.module.css";

function FormulairePostuler(props) {
  const [lettre, setLettre] = useState("");
  const [erreur, setErreur] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (lettre.length > 3000) {
      setErreur("La lettre de motivation ne doit pas dépasser 3000 caractères");
      return;
    }
    props.onEnvoyer(lettre);
  }

  return (
    <div className={styles.overlay}>
      <form className={styles.popup} onSubmit={handleSubmit} noValidate>
        <h3>Postuler : {props.offre.title}</h3>
        <p>{props.offre.companyName}</p>

        <div className={styles.formGroup}>
          <label>Lettre de motivation (facultatif) : </label>
          <textarea
            rows="6"
            className={erreur ? styles.inputError : ""}
            value={lettre}
            onChange={(e) => { setLettre(e.target.value); setErreur(""); }}
            placeholder="Présentez-vous en quelques lignes"
          />
          {erreur && <span className={styles.errorMessage}>{erreur}</span>}
        </div>

        <p className={styles.note}>
          Le CV enregistré dans « Mon CV » sera envoyé avec votre candidature.
        </p>

        <div className={styles.buttons}>
          <button type="submit" className={styles.submitButton}>Envoyer ma candidature</button>
          <button type="button" className={styles.resetButton} onClick={props.onAnnuler}>Annuler</button>
        </div>
      </form>
    </div>
  );
}

export default FormulairePostuler;
