// import { getJSON } from "./utils/getJSON.js";
// import { debounce } from "./utils/debounce.js";
// const el = {
//     q: document.getElementById("q"),
//     list: document.getElementById("results")
// }

// el.q.addEventListener("input", async(e)=>{
//     const query = e.target.value.trim();

//     if(!query || query.length < 2){

//         el.list.replaceChildren()//empty out when new data
//         return;
//     }
//     try {
//   const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=10`;
//   const data = await getJSON(url);
//   console.log= (data.docs)
//   const docs =   data.docs
//   el.list.replaceChildren(...docs.map(makeLi))


//     }catch{

//         console.error("seach failed", err.message)
//         el.list.replaceChildren()

//     }

// })

// el.q.addEventListener("input", onType)


// function makeLi(item){
//     const li = document.createElement("li")
//     li.textContent = item.title;
//     return li;
// }


import { getJSON } from "./utils/getJSON.js";
import { debounce } from "./utils/debounce.js";

const el = {
  q: document.getElementById("q"),
  status: document.getElementById("status"),
  list: document.getElementById("results"),
  retry: document.getElementById("retry")
};

// Central source of truth
let state = {
  phase: "idle", // idle, loading, empty, success, error
  items: [],
  message: ""
};

let dotsTimerId = null;
let dots = 0;

function setState(next) {
  state = { ...state, ...next };
  render();
}

function startLoadingDots() {
  stopLoadingDots(); // stop existing animation
  dots = 0;
  dotsTimerId = setInterval(() => {
    dots = (dots + 1) % 4;
    el.status.textContent = "LOADING" + ".".repeat(dots);
  }, 500);
}

function stopLoadingDots() {
  if (dotsTimerId) {
    clearInterval(dotsTimerId);
    dotsTimerId = null;
    dots = 0;
  }
}

function render() {
  if (state.phase === "idle") {
    stopLoadingDots();
    el.status.textContent = state.message;

  } else if (state.phase === "loading") {
    startLoadingDots();

  } else if (state.phase === "success") {
    stopLoadingDots();
    el.status.textContent = `${state.items.length} results found`;

  } else if (state.phase === "empty") {
    stopLoadingDots();
    el.status.textContent = state.message;

  } else if (state.phase === "error") {
    stopLoadingDots();
    el.status.textContent = state.message;
  }

  if (state.phase === "success") {
    el.list.replaceChildren(...state.items.map(makeLi));
  } else {
    el.list.replaceChildren();
  }

  el.retry.hidden = state.phase !== "error";
}

const onType = debounce(async (e) => {
  const query = e.target.value.trim();

  if (!query) {
    setState({ phase: "idle", items: [], message: "" });
    return;
  }

  if (query.length < 2) {
    setState({ phase: "idle", items: [], message: "Type at least 2 characters" });
    return;
  }

  setState({ phase: "loading", items: [], message: "" });

  try {
    const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=10`;
    const data = await getJSON(url);
    const docs = data.docs;

    if (docs.length === 0) {
      setState({ phase: "empty", items: [], message: "No items found" });
    } else {
      setState({ phase: "success", items: docs, message: "" });
    }
  } catch (err) {
    console.error("Search failed", err.message);
    setState({ phase: "error", items: [], message: "Search failed, please try again" });
  }
}, 350);

el.q.addEventListener("input", onType);

function makeLi(item) {
  const li = document.createElement("li");
  li.textContent = item.title;
  return li;
}

// Initial state
setState({
  phase: "idle",
  items: [],
  message: ""
});
