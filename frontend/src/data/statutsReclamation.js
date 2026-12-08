// Les 3 statuts d'une réclamation (valeur = ce que le backend attend)
export const statuts = [
  { valeur: "EN_ATTENTE", libelle: "En attente" },
  { valeur: "EN_COURS", libelle: "En cours de traitement" },
  { valeur: "RESOLUE", libelle: "Résolue" },
];

export function libelleStatut(valeur) {
  const trouve = statuts.find((s) => s.valeur === valeur);
  return trouve ? trouve.libelle : valeur;
}