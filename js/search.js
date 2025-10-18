// Search Page JavaScript

// Get URL parameters
function getURLParameter(name) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(name);
}

// Get elements
const searchInputMain = document.getElementById('search-input-main');
const searchBtnMain = document.getElementById('search-btn-main');
const resultsGrid = document.getElementById('results-grid');
const resultsTitle = document.getElementById('results-title');
const noResults = document.getElementById('no-results');
const loading = document.getElementById('loading');
const popularSection = document.getElementById('popular-section');
const clearSearchBtn = document.getElementById('clear-search');

// Filter elements
const filterTabs = document.querySelectorAll('.filter-tab');
const categoryFilters = document.querySelectorAll('.category-filter');
const sortSelect = document.getElementById('sort-select');

// Search state
let currentSearchTerm = '';
let currentType = 'all';
let currentCategory = 'all';
let allResults = [];

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    // Check if there's a search query in URL
    const urlSearchTerm = getURLParameter('q');
    if (urlSearchTerm) {
        searchInputMain.value = urlSearchTerm;
        performSearch(urlSearchTerm);
    }
    
    // Setup event listeners
    setupEventListeners();
});

// Setup all event listeners
function setupEventListeners() {
    // Search button click
    if (searchBtnMain) {
        searchBtnMain.addEventListener('click', () => {
            const searchTerm = searchInputMain.value.trim();
            if (searchTerm) {
                performSearch(searchTerm);
            }
        });
    }
    
    // Search input enter key
    if (searchInputMain) {
        searchInputMain.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const searchTerm = searchInputMain.value.trim();
                if (searchTerm) {
                    performSearch(searchTerm);
                }
            }
        });
    }
    
    // Filter tabs
    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            currentType = tab.getAttribute('data-type');
            filterResults();
        });
    });
    
    // Category filters
    categoryFilters.forEach(filter => {
        filter.addEventListener('click', () => {
            categoryFilters.forEach(f => f.classList.remove('active'));
            filter.classList.add('active');
            currentCategory = filter.getAttribute('data-category');
            filterResults();
        });
    });
    
    // Sort select
    if (sortSelect) {
        sortSelect.addEventListener('change', () => {
            sortResults();
        });
    }
    
    // Popular tags
    const popularTags = document.querySelectorAll('.popular-tag');
    popularTags.forEach(tag => {
        tag.addEventListener('click', () => {
            const searchTerm = tag.getAttribute('data-search');
            searchInputMain.value = searchTerm;
            performSearch(searchTerm);
        });
    });
    
    // Clear search button
    if (clearSearchBtn) {
        clearSearchBtn.addEventListener('click', () => {
            searchInputMain.value = '';
        currentSearchTerm = '';
        allResults = [];
        showPopularSection();
        resultsTitle.textContent = 'Recent Searches';
        noResults.style.display = 'none';
        resultsGrid.innerHTML = '';
        });
    }
}

// Perform search
function performSearch(searchTerm) {
    currentSearchTerm = searchTerm.toLowerCase();
    
    // Show loading
    showLoading();
    hidePopularSection();
    
    // Update URL
    const url = new URL(window.location);
    url.searchParams.set('q', searchTerm);
    window.history.pushState({}, '', url);
    
    // Simulate API delay for better UX
    setTimeout(() => {
        // Search in articles
        const articleResults = searchArticles(currentSearchTerm);
        
        // Search in products
        const productResults = searchProducts(currentSearchTerm);
        
        // Combine results
        allResults = [...articleResults, ...productResults];
        
        // Update title
        resultsTitle.textContent = `Search results for "${searchTerm}" (${allResults.length})`;
        
        // Hide loading
        hideLoading();
        
        // Display results
        if (allResults.length === 0) {
            showNoResults();
        } else {
            displayResults(allResults);
        }
    }, 500);
}

// Search in articles
function searchArticles(searchTerm) {
    const results = [];
    
    if (typeof articlesData !== 'undefined') {
        for (const id in articlesData) {
            const article = articlesData[id];
            const title = article.title.toLowerCase();
            const intro = article.intro.toLowerCase();
            const content = article.content.toLowerCase();
            
            if (title.includes(searchTerm) || intro.includes(searchTerm) || content.includes(searchTerm)) {
                results.push({
                    type: 'article',
                    id: article.id,
                    title: article.title,
                    category: article.category,
                    categoryLabel: article.categoryLabel,
                    excerpt: article.intro,
                    image: article.featuredImage,
                    date: article.date,
                    readTime: article.readTime,
                    link: `article.html?id=${article.id}`
                });
            }
        }
    }
    
    return results;
}

// Search in products
function searchProducts(searchTerm) {
    const results = [];
    
    if (typeof productsData !== 'undefined') {
        for (const id in productsData) {
            const productCollection = productsData[id];
            const title = productCollection.title.toLowerCase();
            const intro = productCollection.intro.toLowerCase();
            
            if (title.includes(searchTerm) || intro.includes(searchTerm)) {
                // Use first product image as collection image
                const firstProduct = productCollection.products[0];
                
                results.push({
                    type: 'product',
                    id: productCollection.id,
                    title: productCollection.title,
                    category: productCollection.category,
                    categoryLabel: productCollection.categoryLabel,
                    excerpt: productCollection.intro,
                    image: firstProduct.image,
                    productCount: productCollection.products.length,
                    link: `product.html?id=${productCollection.id}`
                });
            }
        }
    }
    
    return results;
}

// Filter results
function filterResults() {
    let filtered = [...allResults];
    
    // Filter by type
    if (currentType !== 'all') {
        filtered = filtered.filter(result => {
            if (currentType === 'articles') return result.type === 'article';
            if (currentType === 'products') return result.type === 'product';
            return true;
        });
    }
    
    // Filter by category
    if (currentCategory !== 'all') {
        filtered = filtered.filter(result => result.category === currentCategory);
    }
    
    // Update results count
    resultsTitle.textContent = `Search results for "${currentSearchTerm}" (${filtered.length})`;
    
    // Display filtered results
    if (filtered.length === 0) {
        showNoResults();
    } else {
        displayResults(filtered);
    }
}

// Sort results
function sortResults() {
    const sortValue = sortSelect.value;
    let sorted = [...allResults];
    
    switch(sortValue) {
        case 'date':
            sorted.sort((a, b) => {
                // Simplified date sorting - in real app would parse actual dates
                if (!a.date) return 1;
                if (!b.date) return -1;
                return new Date(b.date) - new Date(a.date);
            });
            break;
        case 'popular':
            // Simplified popularity - in real app would use actual metrics
            sorted.sort((a, b) => {
                const aScore = a.type === 'product' ? a.productCount * 10 : 5;
                const bScore = b.type === 'product' ? b.productCount * 10 : 5;
                return bScore - aScore;
            });
            break;
        case 'relevance':
        default:
            // Results are already in relevance order
            break;
    }
    
    displayResults(sorted);
}

// Display results
function displayResults(results) {
    resultsGrid.innerHTML = '';
    noResults.style.display = 'none';
    
    // Apply current filters
    let displayResults = [...results];
    
    if (currentType !== 'all') {
        displayResults = displayResults.filter(result => {
            if (currentType === 'articles') return result.type === 'article';
            if (currentType === 'products') return result.type === 'product';
            return true;
        });
    }
    
    if (currentCategory !== 'all') {
        displayResults = displayResults.filter(result => result.category === currentCategory);
    }
    
    if (displayResults.length === 0) {
        showNoResults();
        return;
    }
    
    displayResults.forEach(result => {
        const card = createResultCard(result);
        resultsGrid.appendChild(card);
    });
}

// Create result card
function createResultCard(result) {
    const card = document.createElement('article');
    card.className = 'search-result-card';
    
    // Highlight search term in title
    const highlightedTitle = highlightText(result.title, currentSearchTerm);
    const highlightedExcerpt = highlightText(result.excerpt, currentSearchTerm);
    
    if (result.type === 'article') {
        card.innerHTML = `
            <div class="search-result-image">
                <img src="${result.image}" alt="${result.title}">
                <div class="result-type-badge article">Article</div>
            </div>
            <div class="search-result-content">
                <span class="result-category">${result.categoryLabel}</span>
                <h3>${highlightedTitle}</h3>
                <p class="result-excerpt">${highlightedExcerpt}</p>
                <div class="result-meta">
                    <span class="result-date">
                        <i class="far fa-calendar"></i> ${result.date}
                    </span>
                    <span class="result-link">
                        Read Article <i class="fas fa-arrow-right"></i>
                    </span>
                </div>
            </div>
        `;
    } else {
        card.innerHTML = `
            <div class="search-result-image">
                <img src="${result.image}" alt="${result.title}">
                <div class="result-type-badge product">Product</div>
            </div>
            <div class="search-result-content">
                <span class="result-category">${result.categoryLabel}</span>
                <h3>${highlightedTitle}</h3>
                <p class="result-excerpt">${highlightedExcerpt}</p>
                <div class="result-meta">
                    <span class="result-date">
                        <i class="fas fa-box"></i> ${result.productCount} Products
                    </span>
                    <span class="result-link">
                        View Products <i class="fas fa-arrow-right"></i>
                    </span>
                </div>
            </div>
        `;
    }
    
    // Add click event
    card.addEventListener('click', () => {
        window.location.href = result.link;
    });
    
    return card;
}

// Highlight search term in text
function highlightText(text, searchTerm) {
    if (!searchTerm) return text;
    
    const regex = new RegExp(`(${escapeRegExp(searchTerm)})`, 'gi');
    return text.replace(regex, '<span class="highlight">$1</span>');
}

// Escape special regex characters
function escapeRegExp(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Show loading
function showLoading() {
    loading.style.display = 'block';
    resultsGrid.style.display = 'none';
    noResults.style.display = 'none';
}

// Hide loading
function hideLoading() {
    loading.style.display = 'none';
    resultsGrid.style.display = 'grid';
}

// Show no results
function showNoResults() {
    resultsGrid.innerHTML = '';
    resultsGrid.style.display = 'none';
    noResults.style.display = 'block';
}

// Show popular section
function showPopularSection() {
    if (popularSection) {
        popularSection.style.display = 'block';
    }
}

// Hide popular section
function hidePopularSection() {
    if (popularSection) {
        popularSection.style.display = 'none';
    }
}

// Newsletter form submission
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input[type="email"]').value;
        
        if (email) {
            alert('Thank you for subscribing! You will receive our latest updates at ' + email);
            newsletterForm.reset();
        }
    });
}

