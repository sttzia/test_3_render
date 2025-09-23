const api = {
  list: () => fetch("/api/items").then((r) => r.json()),
  create: (body) =>
    fetch("/api/items", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }).then((r) => r.json()),
  update: (id, body) =>
    fetch(`/api/items/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }).then((r) => r.json()),
  remove: (id) => fetch(`/api/items/${id}`, { method: "DELETE" }),
};

const el = (sel) => document.querySelector(sel);
const itemsEl = el("#items");

function itemTemplate(item) {
  return `<li class="item" data-id="${item.id}">
    <div>
      <div class="title">${escapeHtml(item.title)}</div>
      <div class="desc">${escapeHtml(item.description || "")}</div>
    </div>
    <div class="controls">
      <span class="badge ${item.done ? "done" : ""}">${
    item.done ? "Done" : "Open"
  }</span>
      <button class="btn btn-accent js-toggle">Toggle</button>
      <button class="btn btn-warning js-edit">Edit</button>
      <button class="btn btn-danger js-delete">Delete</button>
    </div>
  </li>`;
}

function renderItems(items) {
  itemsEl.innerHTML = items.map(itemTemplate).join("");
}

function escapeHtml(str) {
  return str.replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[
        c
      ])
  );
}

async function refresh() {
  const items = await api.list();
  renderItems(items);
}

async function seed() {
  const samples = [
    {
      title: "Buy neon paint",
      description: "Make everything bright!",
      done: false,
    },
    {
      title: "Click lots of buttons",
      description: "Because buttons are fun",
      done: true,
    },
    {
      title: "Build CRUD",
      description: "Create, Read, Update, Delete",
      done: false,
    },
  ];
  for (const s of samples) {
    await api.create(s);
  }
  await refresh();
}

async function clearAll() {
  const items = await api.list();
  for (const i of items) {
    await api.remove(i.id);
  }
  await refresh();
}

function wireEvents() {
  el("#create-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const title = el("#title").value.trim();
    const description = el("#description").value.trim();
    const done = el("#done").checked;
    if (!title) {
      alert("Title is required");
      return;
    }
    await api.create({ title, description, done });
    e.target.reset();
    await refresh();
  });

  el("#refresh").addEventListener("click", refresh);
  el("#seed").addEventListener("click", seed);
  el("#clear").addEventListener("click", async () => {
    if (confirm("Delete ALL items?")) await clearAll();
  });

  itemsEl.addEventListener("click", async (e) => {
    const li = e.target.closest("li.item");
    if (!li) return;
    const id = li.getAttribute("data-id");

    if (e.target.classList.contains("js-toggle")) {
      const badge = li.querySelector(".badge");
      const isDone = badge.classList.contains("done");
      await api.update(id, { done: !isDone });
      await refresh();
    }

    if (e.target.classList.contains("js-edit")) {
      const title = prompt(
        "New title:",
        li.querySelector(".title").textContent
      );
      if (title == null) return;
      const desc = prompt(
        "New description:",
        li.querySelector(".desc").textContent
      );
      await api.update(id, { title, description: desc });
      await refresh();
    }

    if (e.target.classList.contains("js-delete")) {
      if (confirm("Delete this item?")) {
        await api.remove(id);
        await refresh();
      }
    }
  });
}

window.addEventListener("DOMContentLoaded", async () => {
  wireEvents();
  await refresh();
});
