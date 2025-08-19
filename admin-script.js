// --- DOM elements ---
const productForm = document.getElementById('product-details-form');
const productName = document.getElementById('product-name');
const productSku = document.getElementById('product-sku');
const productPrice = document.getElementById('product-price');
const productDescription = document.getElementById('product-description');
const imageUploadArea = document.querySelector('.image-upload');
const imageFileInput = document.getElementById('product-image-upload');
const imagePreview = document.getElementById('image-preview');

// --- New: Connect the header button to the form submission ---
const addProductBtn = document.getElementById('add-new-product-btn');
addProductBtn.addEventListener('click', () => {
    // This will trigger the form's submit event listener
    productForm.submit();
});

// --- Event listener for the image upload area ---
imageUploadArea.addEventListener('click', () => {
    imageFileInput.click();
});

// --- Event listener for when a file is selected ---
imageFileInput.addEventListener('change', (event) => {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            const img = document.createElement('img');
            img.src = e.target.result;
            img.alt = 'Uploaded Image';
            img.style.width = '100%';
            img.style.height = '100%';
            img.style.objectFit = 'cover';
            img.style.borderRadius = '8px';

            imagePreview.innerHTML = '';
            imagePreview.appendChild(img);
        };
        reader.readAsDataURL(file);
    }
});

// --- Event listener for form submission (this is what the header button now calls) ---
productForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = productName.value;
    const sku = productSku.value;
    const price = parseFloat(productPrice.value);
    const description = productDescription.value;

    let imageUrl = '';
    const uploadedImage = imagePreview.querySelector('img');
    if (uploadedImage) {
        imageUrl = uploadedImage.src;
    } else {
        imageUrl = 'https://via.placeholder.com/250';
    }

    // Call the createProduct function from product-service.js
    const newProduct = createProduct({
        name,
        imageUrl,
        sku,
        price,
        description,
    });

    console.log('Product added successfully:', newProduct);

    // Clear the form and image preview
    productForm.reset();
    imagePreview.innerHTML = '<span class="plus-icon">+</span>'; // Reset the preview
});


