const output = document.getElementById("output");

   
        //  (b) Basic if/else
         
        const checkAgeBtn = document.getElementById("checkAgeBtn");
        checkAgeBtn.addEventListener("click", () => {
            const age = Number(document.getElementById("ageInput").value);

            if (age >= 18) {
                console.log('You can vote!');
                output.textContent = "You can vote!";
            } else {
                console.log('Too young to vote.');
                output.textContent = "Too young to vote.";
            }
        });

         
        //  (c) Multiple conditions (else if)
        
        const checkScoreBtn = document.getElementById("checkScoreBtn");
        checkScoreBtn.addEventListener("click", () => {
            const score = Number(document.getElementById("scoreInput").value);

            if (score >= 90) {
                output.textContent = "A grade";
            } else if (score >= 80) {
                output.textContent = "B grade";
            } else if (score >= 70) {
                output.textContent = "C grade";
            } else {
                output.textContent = "Keep studying!";
            }
        });
 
        //  (f) Practice Function
       
        function checkNumber(num) {
            if (num > 0) {
                return "Positive number";
            } else if (num < 0) {
                return "Negative number";
            } else {
                return "Zero";
            }
        }

        const checkNumberBtn = document.getElementById("checkNumberBtn");
        checkNumberBtn.addEventListener("click", () => {
            const num = Number(document.getElementById("numberInput").value);
            output.textContent = checkNumber(num);
        });

    
        // (d) Comparison Operators
        
        console.log(5 === 5);  // true
        console.log(5 !== 3);  // true
        console.log(10 > 5);   // true
        console.log(3 < 8);    // true
        console.log(5 >= 5);   // true
        console.log(4 <= 6);   // true

        
        //  (e) Logical Operators
        
        const age = 20;
        const hasID = true;

        console.log(age >= 18 && hasID); // AND → true
        console.log(age < 18 || hasID);  // OR → true
        console.log(!hasID);             // NOT → false