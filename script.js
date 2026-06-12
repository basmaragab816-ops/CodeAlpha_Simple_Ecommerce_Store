const cartCountElement = document.getElementById('cart-count');
const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');

let cartCounter = 0;

addToCartButtons.forEach(button => {
    button.addEventListener('click', () => {
        cartCounter++;
        
        cartCountElement.textContent = cartCounter;
        
        alert('Product added to cart successfully! 🎉');
    });
});