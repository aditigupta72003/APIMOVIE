const KEY = "favorites";

export function loadFavorites() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    return [];
  }
}

export function saveFavorites(list) {
  localStorage.setItem(KEY, JSON.stringify(list));
}

export function toggleFavorite(movie) {
  const list = loadFavorites();
  const exists = list.find(m => m.id === movie.id);
  let updated;
  if (exists) {
    updated = list.filter(m => m.id !== movie.id);
  } else {
    updated = [...list, movie];
  }
  saveFavorites(updated);
  return updated;
}
