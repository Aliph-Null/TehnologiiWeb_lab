fetch("../data/menu.json")
  .then((r) => r.json())
  .then((menu) => {
    const container = document.getElementById("menu-container");

    menu.forEach((item) => {
      const card = document.createElement("div");

      card.className = "food-card";

      card.innerHTML = `

<img src="${item.image}">

<h3>${item.title}</h3>

<p>${item.price}</p>

`;

      card.onclick = () => {
        openModal({
          image: item.image,
          title: item.title,
          description: item.description,
          details:
            "Ingredients: " +
            item.ingredients +
            " | Allergens: " +
            item.allergens,
        });
      };

      container.appendChild(card);
    });
  });
