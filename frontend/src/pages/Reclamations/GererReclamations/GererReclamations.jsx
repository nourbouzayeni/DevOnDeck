import Logo from "../../../components/Logo";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Reclamation from "../Reclamation/Reclamation.jsx";
import DetailsReclamation from "../DetailsReclamation/DetailsReclamation.jsx";
import { getReclamations, updateReclamationStatus } from "../../../services/reclamationApi.js";
import { profileRequest } from "../../../services/profileApi";
import { statuts, libelleStatut } from "../../../data/statutsReclamation.js";
import styles from "./GererReclamations.module.css";

// Administrateur : consulter, suivre et traiter les réclamations
function GererReclamations() {
  const navigate = useNavigate();
  const [reclamations, setReclamations] = useState(null);
  const [filtre, setFiltre] = useState("TOUTES");
  const [selection, setSelection] = useState(null);
  const [erreur, setErreur] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    getReclamations()
      .then(setReclamations)
      .catch((e) => setErreur(e.message));
  }, []);

  async function enregistrerStatut(nouveauStatut) {
    setErreur("");
    setMessage("");
    try {
      const miseAJour = await updateReclamationStatus(selection.id, nouveauStatut);
      setReclamations(reclamations.map((r) => (r.id === miseAJour.id ? miseAJour : r)));
      setSelection(null);
      setMessage("Statut mis à jour : " + libelleStatut(nouveauStatut) + ".");
    } catch (e) {
      setSelection(null);
      setErreur(e.message);
    }
  }

  async function deconnecter() {
    try {
      await profileRequest("/auth/logout", "POST");
    } finally {
      navigate("/signin", { replace: true });
    }
  }

  if (!reclamations && !erreur) return <p role="status">Chargement…</p>;

  const liste = reclamations || [];
  const affichees = filtre === "TOUTES" ? liste : liste.filter((r) => r.status === filtre);
  const compter = (valeur) => liste.filter((r) => r.status === valeur).length;

  return (
    <div className={styles.page}>
      <header className={styles.topbar}>
        <Logo />
        <strong>Administration</strong>
        <button onClick={deconnecter}>Se déconnecter</button>
      </header>

      <section className={styles.container}>
        <h1 className={styles.title}>Gestion des réclamations</h1>

        {erreur && <p className={styles.erreur} role="alert">{erreur}</p>}
        {message && <p className={styles.succes} role="status">{message}</p>}

        <div className={styles.filtres}>
          <button
            className={filtre === "TOUTES" ? styles.actif : ""}
            onClick={() => setFiltre("TOUTES")}
          >
            Toutes ({liste.length})
          </button>
          {statuts.map((s) => (
            <button
              key={s.valeur}
              className={filtre === s.valeur ? styles.actif : ""}
              onClick={() => setFiltre(s.valeur)}
            >
              {s.libelle} ({compter(s.valeur)})
            </button>
          ))}
        </div>

        {affichees.length === 0 && <p>Aucune réclamation dans cette catégorie.</p>}

        <div className={styles.reclamations}>
          {affichees.map((r) => (
            <Reclamation
              key={r.id}
              sujet={r.subject}
              auteur={r.authorName}
              date={r.createdAt}
              statut={r.status}
              onVoir={() => { setSelection(r); setMessage(""); }}
            />
          ))}
        </div>
      </section>

      {selection && (
        <DetailsReclamation
          reclamation={selection}
          onEnregistrer={enregistrerStatut}
          onFermer={() => setSelection(null)}
        />
      )}
    </div>
  );
}

export default GererReclamations;