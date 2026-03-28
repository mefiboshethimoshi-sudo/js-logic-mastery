 // =========================
        // 📌 b) FILTER
        // =========================
        document.getElementById("btnFilter").addEventListener("click", () => {
            const numbers = [1, 2, 3, 4, 5, 6];

            const evenNumbers = numbers.filter(num => num % 2 === 0);

            console.log(evenNumbers); // [2, 4, 6]

            document.getElementById("filterResult").textContent =
                "Even Numbers: [" + evenNumbers.join(", ") + "]";
        });

        // =========================
        // 📌 c) MAP
        // =========================
        document.getElementById("btnMap").addEventListener("click", () => {
            const numbers = [1, 2, 3];

            const doubled = numbers.map(num => num * 2);

            console.log(doubled); // [2, 4, 6]

            document.getElementById("mapResult").textContent =
                "Doubled Numbers: [" + doubled.join(", ") + "]";
        });

        // =========================
        // 📌 d) FIND
        // =========================
        const users = [
            { name: "Alex", age: 25 },
            { name: "Jordan", age: 30 }
        ];

        document.getElementById("btnFind").addEventListener("click", () => {
            const searchName = document.getElementById("nameInput").value;

            const user = users.find(u => u.name === searchName);

            console.log(user);

            const result = document.getElementById("findResult");

            if (user) {
                result.textContent = "Name: " + user.name + ", Age: " + user.age;
            } else {
                result.textContent = "❌ User not found";
            }
        });

        // =========================
        // 📌 e) PRACTICE (filter + map)
        // =========================
        document.getElementById("btnPractice").addEventListener("click", () => {
            const numbers = [5, 8, 12, 15, 3, 20];

            // Step 1: filter numbers > 10
            const filtered = numbers.filter(num => num > 10);

            // Step 2: double them
            const doubled = filtered.map(num => num * 2);

            console.log("Filtered:", filtered);
            console.log("Doubled:", doubled);

            document.getElementById("practiceResult").textContent =
                "Filtered (>10): [" + filtered.join(", ") + "] | " +
                "Doubled: [" + doubled.join(", ") + "]";
        });