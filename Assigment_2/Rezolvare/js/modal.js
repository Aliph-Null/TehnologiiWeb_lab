const modal = document.getElementById("modal");

function openModal(data) {
  modal.style.display = "flex";

  document.getElementById("modal-img").src = data.image || "";
  document.getElementById("modal-title").innerText = data.title || "";
  document.getElementById("modal-description").innerText =
    data.description || "";
  document.getElementById("modal-details").innerText = data.details || "";
}

window.openModal = openModal;

document.getElementById("modal-close").onclick = () => {
  modal.style.display = "none";
};

window.onclick = (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
};
