// Gestion du localStorage pour les favoris
const STORAGE_KEY = "benir_le_diner_favs";

export function getFavorites() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error("Erreur lecture localStorage", e);
    return [];
  }
}

export function addFavorite(prayer) {
  try {
    const favs = getFavorites();
    if (!favs.find(f => f.id === prayer.id)) {
      favs.push(prayer);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favs));
    }
  } catch (e) {
    console.error("Erreur écriture localStorage", e);
  }
}

export function removeFavorite(prayerId) {
  try {
    const favs = getFavorites().filter(f => f.id !== prayerId);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favs));
  } catch (e) {
    console.error("Erreur suppression localStorage", e);
  }
}