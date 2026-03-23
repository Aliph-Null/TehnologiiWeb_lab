class CalculatorView {
  constructor() {
    this.expressionDisplay = document.getElementById("previous-operand");
    this.resultDisplay = document.getElementById("current-operand");
  }

  visualizeKeyPress(key) {
    const selector = `button[data-number="${key}"], 
                     button[data-operation="${key}"], 
                     button[data-action="${key}"]`;

    const button = document.querySelector(selector);

    if (button) {
      button.classList.add("active-press");
      setTimeout(() => button.classList.remove("active-press"), 100);
    }
  }

  updateDisplay(state) {
    this.expressionDisplay.innerText = state.expression;
    this.resultDisplay.innerText = state.result;
  }

  bindEvents(handler) {
    document
      .querySelector(".calculator-grid")
      .addEventListener("click", (e) => {
        const button = e.target;
        if (!button.matches("button")) return;

        if (button.hasAttribute("data-number")) {
          handler("append", button.innerText);
        } else if (button.dataset.operation) {
          handler("append", button.dataset.operation);
        } else if (button.dataset.action === "clear") {
          handler("clear");
        } else if (button.dataset.action === "calculate") {
          handler("calculate");
        } else if (button.dataset.action === "delete") {
          handler("delete");
        }
      });
  }
}
