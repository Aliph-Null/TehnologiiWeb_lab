class CalculatorController {
  constructor(model, view) {
    this.model = model;
    this.view = view;
    this.view.bindEvents(this.handleAction.bind(this));
    window.addEventListener("keydown", (e) => this.handleKeyboard(e));
  }

  handleKeyboard(e) {
    const key = e.key;
    if (
      /[0-9]/.test(key) ||
      ["(", ")", ".", "+", "-", "*", "/"].includes(key)
    ) {
      this.view.visualizeKeyPress(key);
      this.handleAction("append", key);
    } else if (key === "Enter" || key === "=") {
      e.preventDefault();
      this.view.visualizeKeyPress("=");
      this.handleAction("calculate");
    } else if (key === "Backspace") {
      this.view.visualizeKeyPress("delete");
      this.handleAction("delete");
    } else if (key === "Escape") {
      this.view.visualizeKeyPress("clear");
      this.handleAction("clear");
    }
  }

  handleAction(type, value) {
    if (type === "append") {
      this.model.appendSymbol(value);
    } else if (type === "calculate") {
      this.model.compute();
    } else if (type === "clear") {
      this.model.clear();
    } else if (type === "delete") {
      this.model.deleteLast();
    }

    this.view.updateDisplay(this.model.getState());
  }
}

document.addEventListener("DOMContentLoaded", () => {
  new CalculatorController(new CalculatorModel(), new CalculatorView());
});
