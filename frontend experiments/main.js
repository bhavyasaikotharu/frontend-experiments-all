import { displayBooks } from './bookListing.js';
import { addToCart, removeFromCart } from './cart.js';
import { updateCartDisplay } from './ui.js';

fetch('books.json')
    .then(response => response.json())
    .then(books => {
        displayBooks(books);

        document.getElementById('book-list').addEventListener('click', (e) => {
            if (e.target.tagName === 'BUTTON' && e.target.hasAttribute('data-index')) {
                const index = parseInt(e.target.getAttribute('data-index'));
                addToCart(books[index]);
                updateCartDisplay();
            }
        });

        document.getElementById('cart-items').addEventListener('click', (e) => {
            if (e.target.tagName === 'BUTTON' && e.target.hasAttribute('data-remove')) {
                const index = parseInt(e.target.getAttribute('data-remove'));
                removeFromCart(index);
                updateCartDisplay();
            }
        });

        document.getElementById('checkout').addEventListener('click', () => {
            alert('Proceeding to checkout!');
        });
    });