import { getCart, getTotal } from './cart.js';

export function updateCartDisplay() {
    const cartItems = document.getElementById('cart-items');
    const totalSpan = document.getElementById('total');
    const cart = getCart();
    cartItems.innerHTML = '';
    cart.forEach((book, index) => {
        const itemDiv = document.createElement('div');
        itemDiv.innerHTML = `
            <p>${book.title} by ${book.author} - $${book.price} <button data-remove="${index}">Remove</button></p>
        `;
        cartItems.appendChild(itemDiv);
    });
    totalSpan.textContent = getTotal().toFixed(2);
}