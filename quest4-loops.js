 // =====================
        // 🍎 Fruits Array
        // =====================
        const fruits = ["apple", "banana", "orange"];

        const fruitInput = document.getElementById("fruitInput");
        const addBtn = document.getElementById("addBtn");
        const removeBtn = document.getElementById("removeBtn");
        const showBtn = document.getElementById("showBtn");
        const checkBtn = document.getElementById("checkBtn");

        const fruitList = document.getElementById("fruitList");
        const fruitResult = document.getElementById("fruitResult");

        // ➕ Add fruit
        addBtn.addEventListener("click", () => {
            if(fruitInput.value !== "") {
                fruits.push(fruitInput.value);
                fruitInput.value = "";
            }
        });

        // ➖ Remove last fruit
        removeBtn.addEventListener("click", () => {
            fruits.pop();
        });

        // 📋 Show fruits
        showBtn.addEventListener("click", () => {
            fruitList.innerHTML = "";
            fruits.forEach(fruit => {
                const li = document.createElement("li");
                li.textContent = fruit;
                fruitList.appendChild(li);
            });
        });

        // 🔍 Check banana
        checkBtn.addEventListener("click", () => {
            const exists = fruits.includes("banana");

            fruitResult.textContent = exists 
                ? "✅ Banana exists in the array"
                : "❌ Banana not found";
        });

        // =====================
        // 🔢 Numbers Array
        // =====================
        let numbers = [10, 20, 30, 40, 50];

        const numberInput = document.getElementById("numberInput");
        const addNumberBtn = document.getElementById("addNumberBtn");
        const removeNumberBtn = document.getElementById("removeNumberBtn");
        const showNumbersBtn = document.getElementById("showNumbersBtn");
        const lengthBtn = document.getElementById("lengthBtn");

        const numbersDisplay = document.getElementById("numbersDisplay");
        const numbersLength = document.getElementById("numbersLength");

        // ➕ Add number
        addNumberBtn.addEventListener("click", () => {
            if(numberInput.value !== "") {
                numbers.push(Number(numberInput.value));
                numberInput.value = "";
            }
        });

        // ➖ Remove last number
        removeNumberBtn.addEventListener("click", () => {
            numbers.pop();
        });

        // 📋 Show numbers
        showNumbersBtn.addEventListener("click", () => {
            numbersDisplay.textContent = "Numbers: [" + numbers.join(", ") + "]";
        });

        // 📏 Check length
        lengthBtn.addEventListener("click", () => {
            numbersLength.textContent = "Length: " + numbers.length;
        });
