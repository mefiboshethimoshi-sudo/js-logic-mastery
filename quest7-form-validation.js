 // Object (created as per instruction b)
    let user;

    // Array of objects (instruction e)
    const users = [
      { name: 'Alex', age: 25 },
      { name: 'Jordan', age: 30 },
      { name: 'Sam', age: 22 }
    ];

    // Products array (instruction f)
    const products = [
      { name: 'Laptop', price: 1200, inStock: true },
      { name: 'Phone', price: 800, inStock: false },
      { name: 'Headphones', price: 150, inStock: true }
    ];

    // Create object
    document.getElementById("createBtn").addEventListener("click", function () {
      user = {
        name: 'Alex',
        age: 25,
        email: 'alex@example.com',
        isAdmin: false
      };
      document.getElementById("output").textContent = "Object created successfully.";
    });

    // Access properties (instruction c)
    document.getElementById("accessBtn").addEventListener("click", function () {
      if (!user) {
        alert("Create object first!");
        return;
      }

      let result = "Accessing properties:\n";
      result += "Dot notation: " + user.name + "\n";
      result += "Bracket notation: " + user["name"] + "\n";

      document.getElementById("output").textContent = result;
    });

    // Add property (instruction d)
    document.getElementById("addBtn").addEventListener("click", function () {
      if (!user) {
        alert("Create object first!");
        return;
      }

      user.country = "USA";
      document.getElementById("output").textContent = "Added property: country = USA";
    });

    // Update property (instruction d)
    document.getElementById("updateBtn").addEventListener("click", function () {
      if (!user) {
        alert("Create object first!");
        return;
      }

      user.age = 26;
      document.getElementById("output").textContent = "Updated age to 26";
    });

    // Show users array (instruction e)
    document.getElementById("arrayBtn").addEventListener("click", function () {
      let result = "Users in array:\n";

      users.forEach(user => {
        result += user.name + "\n";
      });

      document.getElementById("output").textContent = result;
    });

    // Show in-stock products (instruction f)
    document.getElementById("productsBtn").addEventListener("click", function () {
      let result = "In-Stock Products:\n";

      const inStockProducts = products.filter(product => product.inStock === true);

      inStockProducts.forEach(product => {
        result += "Name: " + product.name + ", Price: " + product.price + "\n";
      });

      document.getElementById("output").textContent = result;
    });