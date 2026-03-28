function greet(name) {
            console.log('Hello, ' + name + '!');
        }

        // Calling the function
        greet('Alex');    // Hello, Alex!
        greet('Jordan');  // Hello, Jordan!

        
        // (c) Function with return value
    
        function add(a, b) {
            return a + b;
        }

        const result = add(5, 3);
        console.log(result); // 8

        
        // (d) Practice Function
        
        function multiply(x, y) {
            return x * y;
        }

        console.log(multiply(4, 5)); // 20

        
        function greetUser(name) {
            return "Hello, " + name + "!";
        }

        const nameInput = document.getElementById("nameInput");
        const greetBtn = document.getElementById("greetBtn");
        const output = document.getElementById("output");

        greetBtn.addEventListener("click", function() {
            const name = nameInput.value;

            if(name.length > 0) {
                output.textContent = greetUser(name);
            } else {
                output.textContent = "Please enter your name!";
            }
        });