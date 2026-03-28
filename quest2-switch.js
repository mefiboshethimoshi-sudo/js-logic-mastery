  
        //  (b) Traditional Function
        
        function addTraditional(a, b) {
            return a + b;
        }
        console.log("Traditional add:", addTraditional(5, 3)); // 8

    
        //  (c) Arrow Function (shorter)
         
        const add = (a, b) => a + b;
        console.log("Arrow add:", add(5, 3)); // 8
 
        // (d) One Parameter (no brackets needed)
   
        const double = x => x * 2;
        console.log("Double:", double(4)); // 8

      
        //  (e) Arrow Function with code block
       
        const greet = name => {
            const message = `Hello, ${name}!`;
            return message;
        };
        console.log(greet("Alex")); // Hello, Alex!
 
        // (f) Practice Conversion
      
        // Traditional:
        function multiplyTraditional(x, y) {
            return x * y;
        }

        // Converted to Arrow:
        const multiply = (x, y) => x * y;

        console.log("Multiply:", multiply(4, 5)); // 20

    
        // Greeting App (UI)
        
        const greetUser = name => `Hello, ${name}!`;

        const nameInput = document.getElementById("nameInput");
        const greetBtn = document.getElementById("greetBtn");
        const output = document.getElementById("output");

        greetBtn.addEventListener("click", () => {
            const name = nameInput.value;

            if(name.length > 0) {
                output.textContent = greetUser(name);
            } else {
                output.textContent = "Please enter your name!";
            }
        });