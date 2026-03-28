 // 📌 JavaScript
    const searchInput = document.getElementById('searchInput');
    const items = document.querySelectorAll('#itemList li');
    const noResult = document.getElementById('noResult');

    searchInput.addEventListener('input', function() {
      const searchTerm = this.value.toLowerCase();
      let found = false;

      items.forEach(item => {
        const text = item.textContent.toLowerCase();

        if (text.includes(searchTerm)) {
          item.style.display = 'block';
          found = true;
        } else {
          item.style.display = 'none';
        }
      });

      // 📌 Show "No results"
      if (!found) {
        noResult.style.display = 'block';
      } else {
        noResult.style.display = 'none';
      }
    });