// --- Get product ID from the URL ---
const getProductIdFromUrl = () => {
    const params = new URLSearchParams(window.location.search);
    return params.get('id');
};

// --- Function to render the product details on the page ---
const renderProductDetails = (product) => {
    // Get the main container for product details
    const productDetailsGrid = document.querySelector('.product-details-grid');

    if (!product) {
        // If no product is found, display an error message
        productDetailsGrid.innerHTML = '<h2>Product not found!</h2>';
        return;
    }

    // Populate the HTML elements with product data
    document.getElementById('main-product-image').src = product.imageUrl;
    document.getElementById('product-name').textContent = product.name;
    document.getElementById('product-price').textContent = `$${parseFloat(product.price).toFixed(2)}`;
    document.getElementById('product-description').textContent = product.description;

    // Optional: Add logic here to handle colors and sizes if you have them in your product object
    // For example, to render a list of colors:
    // if (product.colors && product.colors.length > 0) {
    //    const colorOptionsDiv = document.getElementById('color-options');
    //    product.colors.forEach(color => {
    //       const colorSwatch = document.createElement('button');
    //       colorSwatch.className = 'color-swatch';
    //       colorSwatch.style.backgroundColor = color;
    //       colorOptionsDiv.appendChild(colorSwatch);
    //    });
    // }
};

// --- Main logic on page load ---
document.addEventListener('DOMContentLoaded', () => {
    const productId = getProductIdFromUrl();
    if (productId) {
        // Use the getProductById function from product-service.js
        const product = getProductById(productId);
        renderProductDetails(product);
    } else {
        // If there's no product ID in the URL, show an error
        const productDetailsGrid = document.querySelector('.product-details-grid');
        productDetailsGrid.innerHTML = '<h2>Invalid product ID.</h2>';
    }
});