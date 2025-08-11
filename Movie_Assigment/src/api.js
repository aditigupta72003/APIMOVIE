const API_KEY = "acadfdabf0a3c95a737d30a7b6130718";
const BASE_URL = "https://api.themoviedb.org/3";
const IMG_BASE = "https://image.tmdb.org/t/p/w342";

async function fetchJSON(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error("HTTP " + res.status);
  try {
    return await res.json();
  } catch {
    throw new Error("Invalid JSON");
  }
}

export async function fetchPopular(limit = 20) {
  const data = await fetchJSON(`${BASE_URL}/movie/popular?api_key=${API_KEY}&page=1`);
  return data.results.slice(0, limit).map(normalizeMovie);
}

export async function searchMovies(query, limit = 20) {
  const data = await fetchJSON(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}&page=1`);
  return data.results.slice(0, limit).map(normalizeMovie);
}

function normalizeMovie(m) {
  return {
    id: m.id,
    title: m.title,
    year: m.release_date ? m.release_date.slice(0, 4) : "N/A",
    poster: m.poster_path ? IMG_BASE + m.poster_path : "https://via.placeholder.com/342x513?text=No+Image",
  };
}
