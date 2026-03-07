fetch("../data/events.json")
  .then((r) => r.json())
  .then((events) => {
    const container = document.getElementById("events-container");

    events.forEach((e) => {
      const card = document.createElement("div");

      card.className = "event-card";

      card.style.backgroundImage = `url(${e.image})`;

      const overlay = document.createElement("div");

      overlay.className = "event-overlay";

      overlay.style.background = `linear-gradient(270deg, ${e.gradient}cc 0%, ${e.gradient}88 40%, transparent 80%)`;

      overlay.innerHTML = `
<h3>${e.title}</h3>
<p>${e.description}</p>
`;

      card.appendChild(overlay);

      card.onclick = () => openModal(e);

      container.appendChild(card);
    });
  });
