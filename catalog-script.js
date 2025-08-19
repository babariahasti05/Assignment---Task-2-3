// --- Function to render products on the page ---
const renderProducts = (productsToDisplay) => {
    const productGrid = document.getElementById('catalog-product-grid');
    if (productGrid) {
        productGrid.innerHTML = '';

        productsToDisplay.forEach(product => {
            const productCard = document.createElement('a'); // Change from <div> to <a> tag
            productCard.href = `product-details.html?id=${product.id}`; // Link to the details page with the product ID
            productCard.className = 'product-card';
            productCard.innerHTML = `
                <img src="${product.imageUrl}" alt="${product.name}">
                <h4>${product.name}</h4>
                <p>${product.description}</p>
                <div class="price-rating">
                    <div class="prices-container">
                        <span class="current-price">$${parseFloat(product.price).toFixed(2)}</span>
                    </div>
                    <span>⭐⭐⭐⭐☆</span>
                </div>
            `;
            productGrid.appendChild(productCard);
        });
    } else {
        console.error("Element with ID 'catalog-product-grid' not found.");
    }
};

// ... The rest of the script is the same ...
document.addEventListener('DOMContentLoaded', () => {
    const allProducts = getAllProducts();
    if (allProducts && allProducts.length > 0) {
        renderProducts(allProducts);
    } else {
        const productGrid = document.getElementById('catalog-product-grid');
        if (productGrid) {
            productGrid.innerHTML = '<p>No products available. Please add some from the admin page.</p>';
        }
    }
});