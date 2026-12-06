import { useEffect, useState } from "react";
import Offre from "../Offre/Offre.jsx";
import FormulairePostuler from "../FormulairePostuler/FormulairePostuler.jsx";
import { getAllJobs, getMyApplications, applyToJob } from "../../../services/jobsApi.js";
import styles from "./Postuler.module.css";

// DEV-6  : postuler sur les offres d'emploi
// DEV-24 : version mobile (grille sur 1 colonne, formulaire en popup plein écran)
function Postuler() {
  const [offres, setOffres] = useState(null);
  const [candidatures, setCandidatures] = useState([]);
  const [offreChoisie, setOffreChoisie] = useState(null);
  const [erreur, setErreur] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    Promise.all([getAllJobs(), getMyApplications()])
      .then(([listeOffres, listeCandidatures]) => {
        setOffres(listeOffres);
        setCandidatures(listeCandidatures);
      })
      .catch((e) => setErreur(e.message));
  }, []);

  // ids des offres où j'ai déjà postulé
  const dejaPostule = candidatures.map((c) => c.jobId);

  async function envoyer(lettre) {
    setErreur("");
    setMessage("");
    try {
      await applyToJob(offreChoisie.id, lettre);
      setMessage("Candidature envoyée pour « " + offreChoisie.title + " ».");
      setOffreChoisie(null);
      setCandidatures(await getMyApplications());
    } catch (e) {
      setOffreChoisie(null);
      setErreur(e.message);
    }
  }

  if (!offres && !erreur) return <p role="status">Chargement…</p>;

  return (
    <section className={styles.container}>
      <h1 className={styles.title}>Offres d'emploi</h1>

      {erreur && <p className={styles.erreur} role="alert">{erreur}</p>}
      {message && <p className={styles.succes} role="status">{message}</p>}

      {offres && offres.length === 0 && (
        <p>Aucune offre disponible pour le moment.</p>
      )}

      <div className={styles.offres}>
        {(offres || []).map((offre) => (
          <Offre
            key={offre.id}
            titre={offre.title}
            entreprise={offre.companyName}
            lieu={offre.location}
            contrat={offre.contractType}
            mode={offre.workMode}
            competences={offre.requiredSkills}
            description={offre.description}
          >
            {dejaPostule.includes(offre.id) ? (
              <button disabled>Déjà postulé</button>
            ) : (
              <button onClick={() => setOffreChoisie(offre)}>Postuler</button>
            )}
          </Offre>
        ))}
      </div>

      <h2 className={styles.sousTitre}>Mes candidatures</h2>
      {candidatures.length === 0 && <p>Vous n'avez pas encore postulé.</p>}
      <ul className={styles.candidatures}>
        {candidatures.map((c) => (
          <li key={c.id}>
            <strong>{c.jobTitle}</strong> – {c.companyName}
            <br />
            <small>
              Envoyée le {new Date(c.appliedAt).toLocaleDateString("fr-FR")} · {c.status}
            </small>
          </li>
        ))}
      </ul>

      {offreChoisie && (
        <FormulairePostuler
          offre={offreChoisie}
          onEnvoyer={envoyer}
          onAnnuler={() => setOffreChoisie(null)}
        />
      )}
    </section>
  );
}

export default Postuler;