fetch("./data/announcements.json")
  .then((r) => r.json())
  .then((data) => {
    const container = document.getElementById("announcements");

    data.forEach((a) => {
      const card = document.createElement("div");

      card.className = "announcement";

      card.innerHTML = `
<img src="${a.image}">
<h3>${a.title}</h3>
<p>${a.description}</p>
`;

      card.onclick = () => openModal(a);

      container.appendChild(card);
    });
  });
