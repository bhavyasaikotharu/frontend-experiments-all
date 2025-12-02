export function displayBooks(books) {
    const bookList = document.getElementById('book-list');
    bookList.innerHTML = '';
    books.forEach((book, index) => {
        const bookDiv = document.createElement('div');
        bookDiv.className = 'book';
        bookDiv.innerHTML = `
            <h3>${book.title}</h3>
            <p>Author: ${book.author}</p>
            <p>Price: $${book.price}</p>
            <p>Availability: ${book.availability}</p>
            ${book.availability === 'in stock' ? `<button data-index="${index}">Add to Cart</button>` : '<p>Out of Stock</p>'}
        `;
        bookList.appendChild(bookDiv);
    });
}