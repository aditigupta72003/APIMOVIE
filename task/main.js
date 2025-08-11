import { quotes } from "./data/quotes.js";
import pick from "./utils/random.js";

const h2 = document.createElement("h2");
const btn = document.createElement("button");

h2.textContent = pick(quotes);
btn.innerText = "Next Quote";

btn.onclick = function () {
  h2.textContent = pick(quotes);
};

document.body.append(h2,btn);
