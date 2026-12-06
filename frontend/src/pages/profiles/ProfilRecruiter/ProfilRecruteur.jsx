import { useEffect, useState } from "react";
import FormulaireProfil from "../FormulaireProfil/FormulaireProfil.jsx";
import { getRecruiterProfile, updateRecruiterProfile } from "../../../services/recruiterApi.js";
import styles from "./ProfilRecruteur.module.css";

// DEV-15 : gérer le profil du recruteur (consulter + modifier)
// DEV-26 : version mobile (la carte passe en une colonne, voir le CSS)
function ProfilRecruteur() {
  const [profil, setProfil] = useState(null);
  const [enEdition, setEnEdition] = useState(false);
  const [erreur, setErreur] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    getRecruiterProfile()
      .then(setProfil)
      .catch((e) => setErreur(e.message));
  }, []);

  async function enregistrer(nouveauProfil) {
    setErreur("");
    setMessage("");
    try {
      setProfil(await updateRecruiterProfile(nouveauProfil));
      setEnEdition(false);
      setMessage("Profil mis à jour avec succès.");
    } catch (e) {
      setEnEdition(false);
      setErreur(e.message);
    }
  }

  if (!profil && !erreur) return <p role="status">Chargement…</p>;

  return (
    <section className={styles.container}>
      <h1 className={styles.title}>Profil de l'entreprise</h1>

      {erreur && <p className={styles.erreur} role="alert">{erreur}</p>}
      {message && <p className={styles.succes} role="status">{message}</p>}

      {profil && (
        <div className={styles.carte}>
          <h2 className={styles.entreprise}>{profil.companyName}</h2>

          <div className={styles.ligne}>
            <span>Responsable</span>
            <strong>{profil.firstName} {profil.lastName}</strong>
          </div>
          <div className={styles.ligne}>
            <span>E-mail</span>
            <strong>{profil.email}</strong>
          </div>
          <div className={styles.ligne}>
            <span>Téléphone</span>
            <strong>{profil.phone || "Non renseigné"}</strong>
          </div>
          <div className={styles.ligne}>
          <div className={styles.ligne}>
            <span>Domaine</span>
            <strong>{profil.domain || "Non renseigné"}</strong>
          </div>
          <div className={styles.ligne}>
            <span>Localisation</span>
            <strong>{profil.location || "Non renseignée"}</strong>
          </div>
            <span>Site web</span>
            {profil.website
              ? <a href={profil.website} target="_blank" rel="noreferrer">{profil.website}</a>
              : <strong>Non renseigné</strong>}
          </div>
          <div className={styles.ligne}>
            <span>Description</span>
            <p>{profil.description || "Aucune description pour le moment."}</p>
          </div>

          <button onClick={() => { setEnEdition(true); setMessage(""); }}>
            Modifier mon profil
          </button>
        </div>
      )}

      {enEdition && (
        <FormulaireProfil
          profil={profil}
          onEnregistrer={enregistrer}
          onAnnuler={() => setEnEdition(false)}
        />
      )}
    </section>
  );
}

export default ProfilRecruteur;