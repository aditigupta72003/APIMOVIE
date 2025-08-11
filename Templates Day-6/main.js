const state = {
  toDos: [
    { id: 1, text: "Task 1", done: false },
    { id: 2, text: "Task 2", done: true }
  ],
  nextId: 3
};

const tpl = document.querySelector("#item-tpl");
const list = document.querySelector("#list");

function renderList(items) {
  const frag = document.createDocumentFragment();

  for (const t of items) {
    const node = tpl.content.firstElementChild.cloneNode(true);

    node.dataset.id = String(t.id);
    node.querySelector(".text").textContent = t.text;

    const checkbox = node.querySelector(".toggle");
    checkbox.checked = t.done;

    // Line-through if done
    node.classList.toggle("is-done", t.done);

    frag.append(node);
  }

  list.replaceChildren(frag);
}

function updateItem(id, patch) {
  const item = state.toDos.find(t => t.id === id);
  if (!item) return;

  Object.assign(item, patch);

  const li = document.querySelector(`.todo[data-id="${id}"]`);
  if (!li) return;

  const toggle = li.querySelector(".toggle");
  toggle.checked = patch.done;
  li.classList.toggle("is-done", patch.done);
}

// Event delegation
list.addEventListener("click", (e) => {

  if (e.target.matches(".toggle")) {
    const li = e.target.closest(".todo");
    const id = Number(li.dataset.id);
    const done = e.target.checked;
    updateItem(id, { done });
    return;
  }

  // Remove button
  const removeBtn = e.target.closest(".remove");
  if (removeBtn) {
    const id = +removeBtn.closest(".todo").dataset.id;
    state.toDos = state.toDos.filter(el => el.id !== id);
    removeBtn.closest(".todo").remove();
    return;
  }
});

renderList(state.toDos);

document.querySelector("#add").addEventListener("submit", (e) => {
  e.preventDefault();
  const text = new FormData(e.currentTarget).get("text").trim();
  if (!text) return;

  state.toDos.push({ id: state.nextId++, text, done: false });
  e.currentTarget.reset();
  renderList(state.toDos);
});
