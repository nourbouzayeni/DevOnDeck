import { useState } from "react";
import styles from "./FormulaireProfil.module.css";

function FormulaireProfil(props) {
  const [prenom, setPrenom] = useState(props.profil.firstName || "");
  const [nom, setNom] = useState(props.profil.lastName || "");
  const [telephone, setTelephone] = useState(props.profil.phone || "");
  const [entreprise, setEntreprise] = useState(props.profil.companyName || "");
  const [domaine, setDomaine] = useState(props.profil.domain || "");
  const [localisation, setLocalisation] = useState(props.profil.location || "");
  const [siteWeb, setSiteWeb] = useState(props.profil.website || "");
  const [description, setDescription] = useState(props.profil.description || "");
  const [erreurs, setErreurs] = useState({});

  function effacerErreur(champ) {
    setErreurs((prev) => {
      const nouvellesErreurs = { ...prev };
      delete nouvellesErreurs[champ];
      return nouvellesErreurs;
    });
  }

  function validerFormulaire() {
    let erreursTemp = {};

    if (prenom.trim() === "") {
      erreursTemp.prenom = "Le prénom est obligatoire";
    }
    if (nom.trim() === "") {
      erreursTemp.nom = "Le nom est obligatoire";
    }
    if (entreprise.trim() === "") {
      erreursTemp.entreprise = "Le nom de l'entreprise est obligatoire";
    }
    if (telephone.trim() !== "" && !/^[0-9+ ]{8,15}$/.test(telephone.trim())) {
      erreursTemp.telephone = "Le téléphone doit contenir entre 8 et 15 chiffres";
    }
    if (siteWeb.trim() !== "" && !/^https?:\/\/.+/.test(siteWeb.trim())) {
      erreursTemp.siteWeb = "Le site web doit commencer par http:// ou https://";
    }
    if (description.length > 2000) {
      erreursTemp.description = "La description ne doit pas dépasser 2000 caractères";
    }

    setErreurs(erreursTemp);
    return Object.keys(erreursTemp).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!validerFormulaire()) return;

    // On envoie les noms de champs attendus par le backend (ProfileUpdate)
    props.onEnregistrer({
      firstName: prenom,
      lastName: nom,
      phone: telephone.trim(),
      companyName: entreprise,
      domain: domaine.trim(),
      location: localisation.trim(),
      website: siteWeb.trim(),
      description: description,
    });
  }

  return (
    <div className={styles.overlay}>
      <form className={styles.popup} onSubmit={handleSubmit} noValidate>
        <h3>Modifier mon profil</h3>

        <div className={styles.formGroup}>
          <label>Prénom : </label>
          <input
            type="text"
            className={erreurs.prenom ? styles.inputError : ""}
            value={prenom}
            onChange={(e) => { setPrenom(e.target.value); effacerErreur("prenom"); }}
          />
          {erreurs.prenom && <span className={styles.errorMessage}>{erreurs.prenom}</span>}
        </div>

        <div className={styles.formGroup}>
          <label>Nom : </label>
          <input
            type="text"
            className={erreurs.nom ? styles.inputError : ""}
            value={nom}
            onChange={(e) => { setNom(e.target.value); effacerErreur("nom"); }}
          />
          {erreurs.nom && <span className={styles.errorMessage}>{erreurs.nom}</span>}
        </div>

        <div className={styles.formGroup}>
          <label>Téléphone : </label>
          <input
            type="text"
            className={erreurs.telephone ? styles.inputError : ""}
            value={telephone}
            onChange={(e) => { setTelephone(e.target.value); effacerErreur("telephone"); }}
          />
          {erreurs.telephone && <span className={styles.errorMessage}>{erreurs.telephone}</span>}
        </div>

        <div className={styles.formGroup}>
          <label>Entreprise : </label>
          <input
            type="text"
            className={erreurs.entreprise ? styles.inputError : ""}
            value={entreprise}
            onChange={(e) => { setEntreprise(e.target.value); effacerErreur("entreprise"); }}
          />
          {erreurs.entreprise && <span className={styles.errorMessage}>{erreurs.entreprise}</span>}
        </div>
                <div className={styles.formGroup}>
          <label>Domaine d'activité : </label>
          <input
            type="text"
            placeholder="Ex : Développement web, Data, Cybersécurité"
            value={domaine}
            onChange={(e) => setDomaine(e.target.value)}
          />
        </div>

        <div className={styles.formGroup}>
          <label>Localisation : </label>
          <input
            type="text"
            placeholder="Ex : Tunis, Tunisie"
            value={localisation}
            onChange={(e) => setLocalisation(e.target.value)}
          />
        </div>
        <div className={styles.formGroup}>
          <label>Site web : </label>
          <input
            type="text"
            placeholder="https://www.exemple.com"
            className={erreurs.siteWeb ? styles.inputError : ""}
            value={siteWeb}
            onChange={(e) => { setSiteWeb(e.target.value); effacerErreur("siteWeb"); }}
          />
          {erreurs.siteWeb && <span className={styles.errorMessage}>{erreurs.siteWeb}</span>}
        </div>

        <div className={styles.formGroup}>
          <label>Description de l'entreprise : </label>
          <textarea
            rows="5"
            className={erreurs.description ? styles.inputError : ""}
            value={description}
            onChange={(e) => { setDescription(e.target.value); effacerErreur("description"); }}
          />
          {erreurs.description && <span className={styles.errorMessage}>{erreurs.description}</span>}
        </div>

        <div className={styles.buttons}>
          <button type="submit" className={styles.submitButton}>Enregistrer</button>
          <button type="button" className={styles.resetButton} onClick={props.onAnnuler}>Annuler</button>
        </div>
      </form>
    </div>
  );
}

export default FormulaireProfil;