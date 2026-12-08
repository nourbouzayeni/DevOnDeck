import { useState } from "react";
import { Link } from "react-router-dom";
import { createReclamation } from "../../../services/reclamationApi.js";
import styles from "./EnvoyerReclamation.module.css";

function EnvoyerReclamation() {
  const [sujet, setSujet] = useState("");
  const [message, setMessage] = useState("");
  const [info, setInfo] = useState("");
  const [erreur, setErreur] = useState("");
  const [envoi, setEnvoi] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setInfo("");
    setErreur("");
    setEnvoi(true);
    try {
      await createReclamation(sujet, message);
      setInfo("Votre réclamation a été envoyée. Nous la traiterons rapidement.");
      setSujet("");
      setMessage("");
    } catch (err) {
      setErreur(err.message);
    } finally {
      setEnvoi(false);
    }
  }

  return (
    <div className={styles.page}>
      <form className={styles.carte} onSubmit={handleSubmit}>
        <h1 className={styles.titre}>Envoyer une réclamation</h1>
        <p className={styles.intro}>
          Un problème ? Décrivez-le ci-dessous, l'administrateur vous répondra.
        </p>

        {erreur && <p className={styles.erreur} role="alert">{erreur}</p>}
        {info && <p className={styles.succes} role="status">{info}</p>}

        <div className={styles.groupe}>
          <label htmlFor="sujet">Sujet</label>
          <input
            id="sujet"
            value={sujet}
            onChange={(e) => setSujet(e.target.value)}
            placeholder="Ex : Problème de connexion"
            maxLength={255}
            required
          />
        </div>

        <div className={styles.groupe}>
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Expliquez votre problème en détail…"
            maxLength={3000}
            required
          />
          <span className={styles.compteur}>{message.length} / 3000</span>
        </div>

        <button type="submit" className={styles.bouton} disabled={envoi}>
          {envoi ? "Envoi…" : "Envoyer"}
        </button>
      </form>
    </div>
  );
}

export default EnvoyerReclamation;