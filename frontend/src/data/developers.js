
import { apiRoot } from "../services/profileApi.js";

const API_URL = apiRoot + "/developers";

// Récupérer les développeurs depuis la base de données
export async function getDevelopers() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Impossible de récupérer les développeurs.");
  }

  const developers = await response.json();

  // Adapter les données reçues au format utilisé par les cartes React
  return developers.map((developer) => ({
    id: developer.id,
    name: `${developer.firstName || ""} ${developer.lastName || ""}`.trim(),
    initials: `${developer.firstName?.[0] || ""}${developer.lastName?.[0] || ""}`.toUpperCase(),
    title: developer.experience || "Developer",
    location: developer.location || "Non renseigné",
    availability: "Available",
    bio: developer.biography || "",
    skills: [
      ...(developer.skills ? developer.skills.split(",").map(skill => skill.trim()) : []),
      ...(developer.featuredLanguages || []),
      ...(developer.frameworks || [])
    ]
  }));
}
