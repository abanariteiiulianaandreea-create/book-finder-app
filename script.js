// Get DOM elements
const searchInput = document.getElementById('search-input');
const searchButton = document.getElementById('search-button');
const resultsContainer = document.getElementById('results');

// Add event listeners
searchButton.addEventListener('click', performSearch);
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        performSearch();
    }
});

// Main search function
async function performSearch() {
    const searchTerm = searchInput.value.trim();
    if (!searchTerm) return;

    // Clear previous results
    resultsContainer.innerHTML = '';
    
    try {
        // Fetch data from Open Library API
        const response = await fetch(`https://openlibrary.org/search.json?q=${encodeURIComponent(searchTerm)}`);
        const data = await response.json();

        if (data.docs.length === 0) {
            resultsContainer.innerHTML = '<p>No books found.</p>';
            return;
        }

        // Display results
        data.docs.slice(0, 10).forEach(book => {
            const bookCard = document.createElement('div');
            bookCard.className = 'book-card';

            // Create cover image
            const coverImg = document.createElement('img');
            const coverId = book.cover_i;
            coverImg.src = coverId 
                ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`
                : 'placeholder-image.jpg';
            coverImg.alt = book.title;

            // Create book info
            const bookInfo = document.createElement('div');
            bookInfo.className = 'book-info';

            const title = document.createElement('h3');
            title.textContent = book.title;

            const author = document.createElement('p');
            author.textContent = `Author: ${book.author_name ? book.author_name.join(', ') : 'Unknown'}`;

            // Append elements
            bookInfo.appendChild(title);
            bookInfo.appendChild(author);
            bookCard.appendChild(coverImg);
            bookCard.appendChild(bookInfo);
            resultsContainer.appendChild(bookCard);
        });

    } catch (error) {
        resultsContainer.innerHTML = '<p>Error fetching books. Please try again later.</p>';
        console.error('Search error:', error);
    }
}