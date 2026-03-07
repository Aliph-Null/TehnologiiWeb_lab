const basePath = window.location.pathname.includes("/pages/") ? "../" : "./";

fetch(basePath + "data/header.json")
  .then((res) => res.json())
  .then((data) => {
    const header = document.getElementById("header");

    let links = "";

    data.nav.forEach((link) => {
      const url = basePath + link.url;

      links += `<a href="${url}">${link.name}</a>`;
    });

    header.innerHTML = `
      <div class="nav">

        <div class="logo">
          <img src="${basePath + data.logo}">
          <span>${data.siteName}</span>
        </div>

        <nav>
          ${links}
        </nav>

      </div>
    `;
  });
