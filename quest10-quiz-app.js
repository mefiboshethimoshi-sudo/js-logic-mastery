 // 📌 Product array
    let products = [
      { name: "Laptop", price: 500, category: "Electronics", inStock: true },
      { name: "T-Shirt", price: 20, category: "Clothing", inStock: true },
      { name: "Bread", price: 5, category: "Food", inStock: false },
      { name: "Phone", price: 300, category: "Electronics", inStock: true }
    ];

    const nameInput = document.getElementById("name");
    const priceInput = document.getElementById("price");
    const categoryInput = document.getElementById("category");
    const inStockInput = document.getElementById("inStock");

    const addBtn = document.getElementById("addBtn");
    const searchInput = document.getElementById("search");
    const stockFilter = document.getElementById("stockFilter");
    const sortSelect = document.getElementById("sortPrice");

    const productList = document.getElementById("productList");
    const totalValueDisplay = document.getElementById("totalValue");

    let currentCategory = "All";

    // 📌 Display function
    function displayProducts(list) {
      productList.innerHTML = "";

      list.forEach(product => {
        const li = document.createElement("li");

        li.textContent =
          product.name +
          " - $" + product.price +
          " - " + product.category +
          " - " + (product.inStock ? "In Stock" : "Out of Stock");

        productList.appendChild(li);
      });

      // 📌 Total value using reduce
      const totalValue = list.reduce((sum, product) => {
        return sum + product.price;
      }, 0);

      totalValueDisplay.textContent = "Total Inventory Value: $" + totalValue;
    }

    // 📌 Apply all filters + sort
    function applyFilters() {
      let filtered = [...products];

      // Category filter
      if (currentCategory !== "All") {
        filtered = filtered.filter(p => p.category === currentCategory);
      }

      // Stock filter
      if (stockFilter.checked) {
        filtered = filtered.filter(p => p.inStock === true);
      }

      // Search filter
      const searchValue = searchInput.value.toLowerCase();
      if (searchValue) {
        filtered = filtered.filter(p =>
          p.name.toLowerCase().includes(searchValue) ||
          p.category.toLowerCase().includes(searchValue)
        );
      }

      // Sort by price
      const sortValue = sortSelect.value;

      if (sortValue === "lowHigh") {
        filtered.sort((a, b) => a.price - b.price);
      } else if (sortValue === "highLow") {
        filtered.sort((a, b) => b.price - a.price);
      }

      displayProducts(filtered);
    }

    // 📌 Add product
    addBtn.addEventListener("click", function() {
      const name = nameInput.value.trim();
      const price = Number(priceInput.value);
      const category = categoryInput.value.trim();
      const inStock = inStockInput.value === "true";

      // Validation
      if (name === "" || isNaN(price) || category === "") {
        alert("Please fill all fields correctly!");
        return;
      }

      const newProduct = { name, price, category, inStock };

      products.push(newProduct);

      // Clear inputs
      nameInput.value = "";
      priceInput.value = "";
      categoryInput.value = "";
      inStockInput.value = "true";

      applyFilters();
    });

    // 📌 Category filter
    function filterByCategory(category) {
      currentCategory = category;
      applyFilters();
    }

    // 📌 Event listeners
    searchInput.addEventListener("input", applyFilters);
    stockFilter.addEventListener("change", applyFilters);
    sortSelect.addEventListener("change", applyFilters);

    // Initial display
    displayProducts(products);