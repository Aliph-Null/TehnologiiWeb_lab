class CalculatorModel {
  constructor() {
    this.expression = "";
    this.result = "0";
    this.shouldReset = false;
  }

  clear() {
    this.expression = "";
    this.result = "0";
    this.shouldReset = false;
  }

  appendSymbol(symbol) {
    if (this.shouldReset) {
      if (!isNaN(symbol) || symbol === "(") {
        this.expression = symbol;
      } else {
        this.expression = this.result + symbol;
      }
      this.shouldReset = false;
    } else {
      this.expression += symbol;
    }
    this.tryCompute();
  }

  deleteLast() {
    if (this.shouldReset) {
      this.clear();
      return;
    }

    this.expression = this.expression.toString().slice(0, -1);

    this.tryCompute();
  }

  prepareExpression(expr) {
    let cleaned = expr.replace(/÷/g, "/").replace(/×/g, "*");
    cleaned = cleaned.replace(/(\d)(\()/g, "$1*$2");
    cleaned = cleaned.replace(/(\))(\d)/g, "$1*$2");
    cleaned = cleaned.replace(/(\))(\()/g, "$1*$2");

    const openBrackets = (cleaned.match(/\(/g) || []).length;
    const closeBrackets = (cleaned.match(/\)/g) || []).length;
    const missingBrackets = openBrackets - closeBrackets;

    if (missingBrackets > 0) {
      cleaned += ")".repeat(missingBrackets);
    }
    return cleaned;
  }

  tryCompute() {
    if (!this.expression) {
      this.result = "0";
      return;
    }

    try {
      const finalExpr = this.prepareExpression(this.expression);

      if (/[0-9)]/.test(this.expression)) {
        const evalResult = new Function(`return ${finalExpr}`)();

        if (!isFinite(evalResult)) {
          this.result = "Error: Div by 0";
          return;
        }

        if (typeof evalResult === "number") {
          this.result = Number.isInteger(evalResult)
            ? evalResult.toString()
            : evalResult.toFixed(4).replace(/\.?0+$/, "");
        }
      }
    } catch (e) {
      this.result = "Still typing...";
    }
  }

  compute() {
    this.tryCompute();
    this.shouldReset = true;
  }

  getState() {
    return {
      expression: this.expression || "0",
      result: this.result,
    };
  }
}
