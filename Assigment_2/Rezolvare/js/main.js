let resourcesData = [];
let activeTag = null;

fetch("./data/resources.json")
  .then((r) => r.json())
  .then((data) => {
    resourcesData = data;

    renderResources(data);
    createTagFilters(data);
  });

function renderResources(list) {
  const container = document.getElementById("resources");

  container.innerHTML = "";

  list.forEach((r) => {
    const card = document.createElement("div");

    card.className = "card";

    card.innerHTML = `
<h3>${r.name}</h3>
<p><b>Locatie:</b> ${r.location}</p>
<p><b>Program:</b> ${r.program}</p>
<p>${r.tags.join(", ")}</p>
`;

    container.appendChild(card);
  });
}

function createTagFilters(data) {
  const tags = new Set();

  data.forEach((r) => {
    r.tags.forEach((t) => tags.add(t));
  });

  const container = document.getElementById("tagFilters");

  tags.forEach((tag) => {
    const chip = document.createElement("div");

    chip.className = "tag-chip";

    chip.innerText = tag;

    chip.onclick = () => {
      // daca acest tag este deja selectat -> deselect
      if (activeTag === tag) {
        chip.classList.remove("active");
        activeTag = null;
      } else {
        document
          .querySelectorAll(".tag-chip")
          .forEach((c) => c.classList.remove("active"));

        chip.classList.add("active");
        activeTag = tag;
      }

      applyFilters();
    };

    container.appendChild(chip);
  });
}

document
  .getElementById("searchResources")
  .addEventListener("input", applyFilters);

function applyFilters() {
  const text = document.getElementById("searchResources").value.toLowerCase();

  let filtered = resourcesData;

  if (text) {
    filtered = filtered.filter(
      (r) =>
        r.name.toLowerCase().includes(text) ||
        r.tags.join("").toLowerCase().includes(text),
    );
  }

  if (activeTag) {
    filtered = filtered.filter((r) => r.tags.includes(activeTag));
  }

  renderResources(filtered);
}
