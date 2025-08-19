// --- Product Service for localStorage Management ---

/**
 * Saves a new product to localStorage.
 * @param {object} product - The product object to save.
 * @returns {object} The newly created product object with a unique ID.
 */
const createProduct = (product) => {
    const products = getAllProducts();
    const newProduct = {
        id: Date.now().toString(), // Unique ID
        ...product,
    };
    products.push(newProduct);
    localStorage.setItem('products', JSON.stringify(products));
    return newProduct;
};

/**
 * Retrieves a single product by its ID from localStorage.
 * @param {string} productId - The ID of the product to retrieve.
 * @returns {object|null} The product object or null if not found.
 */
const getProductById = (productId) => {
    const products = getAllProducts();
    return products.find(p => p.id === productId) || null;
};

/**
 * Retrieves all products from localStorage.
 * @returns {Array} An array of all product objects.
 */
const getAllProducts = () => {
    const productsJSON = localStorage.getItem('products');
    return productsJSON ? JSON.parse(productsJSON) : [];
};

/**
 * Updates an existing product in localStorage.
 * @param {string} productId - The ID of the product to update.
 * @param {object} updatedFields - An object containing the fields to update.
 * @returns {object|null} The updated product object or null if the product was not found.
 */
const updateProduct = (productId, updatedFields) => {
    const products = getAllProducts();
    const productIndex = products.findIndex(p => p.id === productId);

    if (productIndex === -1) {
        return null;
    }

    products[productIndex] = {
        ...products[productIndex],
        ...updatedFields,
    };

    localStorage.setItem('products', JSON.stringify(products));
    return products[productIndex];
};


//

/**
 * Deletes a product from localStorage by its ID.
 * @param {string} productId - The ID of the product to delete.
 * @returns {boolean} True if the product was deleted, false otherwise.
 */
const deleteProduct = (productId) => {
    let products = getAllProducts();
    const initialLength = products.length;
    products = products.filter(p => p.id !== productId);

    if (products.length < initialLength) {
        localStorage.setItem('products', JSON.stringify(products));
        return true;
    }
    return false;
};

/**
 * Searches for products whose name contains a given keyword (case-insensitive).
 * @param {string} keyword - The keyword to search for in product names.
 * @returns {Array} An array of matching product objects.
 */
const searchProducts = (keyword) => {
    if (!keyword) {
        return getAllProducts();
    }
    const products = getAllProducts();
    const lowercasedKeyword = keyword.toLowerCase();
    return products.filter(p => p.name.toLowerCase().includes(lowercasedKeyword));
};
