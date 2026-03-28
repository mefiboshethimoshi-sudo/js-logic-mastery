// Elements
    const num1Input = document.getElementById("num1");
    const num2Input = document.getElementById("num2");
    const resultDisplay = document.getElementById("result");

    const addBtn = document.getElementById("addBtn");
    const subBtn = document.getElementById("subBtn");
    const mulBtn = document.getElementById("mulBtn");
    const divBtn = document.getElementById("divBtn");

    // 📌 Get values with validation
    function getValues() {
      const n1 = num1Input.value;
      const n2 = num2Input.value;

      // Check empty
      if (n1 === "" || n2 === "") {
        alert("Please enter both numbers!");
        return null;
      }

      // Convert to numbers
      const num1 = Number(n1);
      const num2 = Number(n2);

      // Check if valid numbers
      if (isNaN(num1) || isNaN(num2)) {
        alert("Please enter valid numbers!");
        return null;
      }

      return { n1: num1, n2: num2 };
    }

    // Functions
    function add(n1, n2) {
      return n1 + n2;
    }

    function subtract(n1, n2) {
      return n1 - n2;
    }

    function multiply(n1, n2) {
      return n1 * n2;
    }

    function divide(n1, n2) {
      if (n2 === 0) return "Cannot divide by zero";
      return n1 / n2;
    }

    // Event listeners
    addBtn.addEventListener("click", function() {
      const values = getValues();
      if (!values) return;

      resultDisplay.innerText = "Result: " + add(values.n1, values.n2);
    });

    subBtn.addEventListener("click", function() {
      const values = getValues();
      if (!values) return;

      resultDisplay.innerText = "Result: " + subtract(values.n1, values.n2);
    });

    mulBtn.addEventListener("click", function() {
      const values = getValues();
      if (!values) return;

      resultDisplay.innerText = "Result: " + multiply(values.n1, values.n2);
    });

    divBtn.addEventListener("click", function() {
      const values = getValues();
      if (!values) return;

      resultDisplay.innerText = "Result: " + divide(values.n1, values.n2);
    });