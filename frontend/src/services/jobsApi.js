import { sessionRequest } from "./profileApi";

// Messages affichés selon le code d'erreur renvoyé par le serveur
const messages = {
  400: "Vérifiez les champs saisis. Pour postuler, votre CV doit être enregistré dans « My CV ».",
  403: "Vous n'avez pas le droit d'effectuer cette action.",
  404: "Cette offre est introuvable (elle a peut-être été supprimée).",
  409: "Vous avez déjà postulé à cette offre.",
};

// Appel API avec session + CSRF (déjà gérés par sessionRequest)
async function call(path, method = "GET", body) {
  const response = await sessionRequest(path, method, body);
  if (response.status === 401) {
    window.location.replace("/signin");
    throw new Error("Veuillez vous reconnecter.");
  }
  if (!response.ok) {
    const error = new Error(messages[response.status] || "La requête a échoué. Réessayez.");
    error.status = response.status;
    throw error;
  }
  return response.status === 204 ? null : response.json();
}

/* ---- DEV-6 / DEV-24 : le développeur postule ---- */
export const getAllJobs = () => call("/jobs");
export const getMyApplications = () => call("/applications/mine");
export const applyToJob = (jobId, coverLetter) =>
  call("/applications", "POST", { jobId, coverLetter });