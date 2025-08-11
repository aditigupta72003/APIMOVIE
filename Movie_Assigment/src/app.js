import { fetchPopular, searchMovies } from "./api.js";
import { debounce } from "./debounce.js";
import { loadFavorites, toggleFavorite } from "./favorites.js";

const state = {
  status: "idle",
  items: [],
  errorMessage: "",
  favorites: [],
  mode: "popular",
  lastQuery: ""
};

const els = {
  search: document.getElementById("search"),
  status: document.getElementById("status"),
  results: document.getElementById("results"),
  favorites: document.getElementById("favorites"),
  resultsHeading: document.getElementById("results-heading")
};

function setState(next) {
  Object.assign(state, next);
  render();
}

async function loadPopular() {
  setState({ status: "loading", mode: "popular", lastQuery: "" });
  try {
    const movies = await fetchPopular();
    setState({
      status: movies.length ? "success" : "empty",
      items: movies,
      errorMessage: movies.length ? "" : "No popular movies found"
    });
  } catch (err) {
    setState({ status: "error", errorMessage: err.message });
  }
}

async function doSearch(query) {
  setState({ status: "loading", mode: "search", lastQuery: query });
  try {
    const movies = await searchMovies(query);
    setState({
      status: movies.length ? "success" : "empty",
      items: movies,
      errorMessage: movies.length ? "" : "No results found"
    });
  } catch (err) {
    setState({ status: "error", errorMessage: err.message });
  }
}

function render() {
  // Heading
  if (state.mode === "popular") {
    els.resultsHeading.textContent = "Popular Movies";
  } else {
    els.resultsHeading.textContent = `Results for: ${state.lastQuery}`;
  }

  // Status text
  if (state.status === "idle") els.status.textContent = "";
  if (state.status === "loading") els.status.textContent = "Loading...";
  if (state.status === "error") els.status.textContent = state.errorMessage;
  if (state.status === "empty") els.status.textContent = state.errorMessage;
  if (state.status === "success") els.status.textContent = "";

  // Results grid
  if (state.status === "success") {
    els.results.replaceChildren(...state.items.map(makeCard));
  } else {
    els.results.replaceChildren();
  }

  // Favorites grid
  els.favorites.replaceChildren(...state.favorites.map(makeCard));
}

function makeCard(movie) {
  const card = document.createElement("div");
  card.className = "card";

  const img = document.createElement("img");
  img.src = movie.poster;
  img.alt = movie.title;

  const title = document.createElement("h3");
  title.textContent = `${movie.title} (${movie.year})`;

  const btn = document.createElement("button");
  const isFav = state.favorites.some(f => f.id === movie.id);
  btn.textContent = isFav ? "Remove Favorite" : "Add Favorite";
  btn.onclick = () => {
    const updated = toggleFavorite(movie);
    setState({ favorites: updated });
  };

  card.append(img, title, btn);
  return card;
}

// Search input handling
els.search.addEventListener("input", debounce((e) => {
  const q = e.target.value.trim();
  if (!q) {
    loadPopular();
    return;
  }
  if (q.length >= 2) {
    doSearch(q);
  }
}, 400));

// Init
function init() {
  const favs = loadFavorites();
  setState({ favorites: favs });
  loadPopular();
}

init();
