 const list = document.getElementById("list");

        // Clear function
        function clearList() {
            list.innerHTML = "";
        }

        // =========================
        // 📌 b) Classic for loop (Action: create list items)
        // =========================
        document.getElementById("btnClassic").addEventListener("click", () => {
            clearList();

            for (let i = 0; i < 5; i++) {
                const li = document.createElement("li");
                li.textContent = "Count: " + i;
                list.appendChild(li);
            }
        });

        // =========================
        // 📌 c) Loop through array (Fruits)
        // =========================
        const fruits = ["apple", "banana", "orange"];

        document.getElementById("btnFruits").addEventListener("click", () => {
            clearList();

            for (let i = 0; i < fruits.length; i++) {
                const li = document.createElement("li");
                li.textContent = fruits[i];
                list.appendChild(li);
            }
        });

        // =========================
        // 📌 d) forEach loop
        // =========================
        document.getElementById("btnForEach").addEventListener("click", () => {
            clearList();

            fruits.forEach(fruit => {
                const li = document.createElement("li");
                li.textContent = fruit;
                list.appendChild(li);
            });
        });

        // =========================
        // 📌 e) Practice: Greet names
        // =========================
        document.getElementById("btnNames").addEventListener("click", () => {
            clearList();

            const names = ["John", "Mary", "David", "Sarah", "Ali"];

            for (let i = 0; i < names.length; i++) {
                const li = document.createElement("li");
                li.textContent = "Hello, " + names[i] + "!";
                list.appendChild(li);
            }
        });
