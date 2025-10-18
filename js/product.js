// Product Page JavaScript

// Get product ID from URL
const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get('id');

if (productId && productsData[productId]) {
    const productData = productsData[productId];
    
    // Populate product header
    const productHeader = document.getElementById('product-header');
    productHeader.innerHTML = `
        <div class="category-badge ${productData.category}">${productData.categoryLabel}</div>
        <h1>${productData.title}</h1>
        <p class="intro">${productData.intro}</p>
    `;
    
    // Populate products showcase
    const productsShowcase = document.getElementById('products-showcase');
    productsShowcase.innerHTML = productData.products.map(product => `
        <div class="product-card-full">
            <div class="product-content-wrapper">
                <div class="product-image-section">
                    <img src="${product.image}" alt="${product.name}" class="product-main-image">
                    <div class="product-badge">${product.badge}</div>
                </div>
                <div class="product-details-section">
                    <div class="product-brand">${product.brand}</div>
                    <h2 class="product-title">${product.name}</h2>
                    <div class="product-rating-section">
                        <div class="rating-stars">
                            ${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))}
                        </div>
                        <div class="rating-text">${product.rating} / 5 (${product.reviews} reviews)</div>
                    </div>
                    <div class="product-price-section">
                        <div class="product-price">${product.price}</div>
                        <div class="price-note">Price may vary by retailer</div>
                    </div>
                    <div class="product-description">
                        <p>${product.description}</p>
                    </div>
                    <div class="product-features">
                        <h4>Key Features</h4>
                        <ul class="features-list">
                            ${product.features.map(feature => `<li>${feature}</li>`).join('')}
                        </ul>
                    </div>
                    <div class="product-buttons">
                        <a href="${product.link}" target="_blank" class="btn-primary">View Product</a>
                        <button class="btn-secondary" onclick="shareProduct('${product.name}')">
                            <i class="fas fa-share-alt"></i> Share
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
    
    // Populate buying guide
    const buyingGuide = document.getElementById('buying-guide');
    buyingGuide.innerHTML = `
        <h2>Buying Guide</h2>
        <div class="buying-guide-content">
            ${productData.buyingGuide}
        </div>
    `;
    
    // Update page title
    document.title = `${productData.title} - Fable & Feast`;
    
} else {
    // Product not found, redirect to home
    window.location.href = 'index.html';
}

// Share product function
function shareProduct(productName) {
    if (navigator.share) {
        navigator.share({
            title: productName,
            text: `Check out this product: ${productName}`,
            url: window.location.href
        }).catch(err => console.log('Error sharing:', err));
    } else {
        // Fallback: copy to clipboard
        navigator.clipboard.writeText(window.location.href).then(() => {
            alert('Link copied to clipboard!');
        });
    }
}

