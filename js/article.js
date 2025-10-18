// Article Page JavaScript

// Get article ID from URL
const urlParams = new URLSearchParams(window.location.search);
const articleId = urlParams.get('id');

if (articleId && articlesData[articleId]) {
    const article = articlesData[articleId];
    
    // Populate article header
    const articleHeader = document.getElementById('article-header');
    articleHeader.innerHTML = `
        <div class="category-badge ${article.category}">${article.categoryLabel}</div>
        <h1>${article.title}</h1>
        <div class="article-meta">
            <span class="date"><i class="far fa-calendar"></i> ${article.date}</span>
            <span class="read-time"><i class="far fa-clock"></i> ${article.readTime}</span>
        </div>
        <div class="author-info">
            <img src="${article.author.avatar}" alt="${article.author.name}" class="author-avatar">
            <div class="author-details">
                <div class="author-name">${article.author.name}</div>
                <div class="author-title">${article.author.title}</div>
            </div>
        </div>
    `;
    
    // Populate article body
    const articleBody = document.getElementById('article-body');
    articleBody.innerHTML = `
        <img src="${article.featuredImage}" alt="${article.title}" class="article-featured-image">
        <div class="article-intro">${article.intro}</div>
        ${article.content}
    `;
    
    // Update page title
    document.title = `${article.title} - Fable & Feast`;
    
    // Populate related articles
    const relatedArticles = getRelatedArticles(articleId, 3);
    const relatedContainer = document.getElementById('related-articles');
    
    relatedContainer.innerHTML = relatedArticles.map(related => `
        <article class="related-card" onclick="window.location.href='article.html?id=${related.id}'">
            <div class="article-image">
                <img src="${related.featuredImage}" alt="${related.title}">
                <div class="category-badge ${related.category}">${related.categoryLabel}</div>
            </div>
            <div class="article-content">
                <h4>${related.title}</h4>
                <div class="article-meta">
                    <span class="date"><i class="far fa-calendar"></i> ${related.date}</span>
                </div>
            </div>
        </article>
    `).join('');
    
    // Share functionality
    const shareButtons = document.querySelectorAll('.share-btn');
    shareButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const shareType = btn.classList[1];
            const url = window.location.href;
            const title = article.title;
            
            switch(shareType) {
                case 'facebook':
                    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank');
                    break;
                case 'twitter':
                    window.open(`https://twitter.com/intent/tweet?url=${url}&text=${title}`, '_blank');
                    break;
                case 'pinterest':
                    window.open(`https://pinterest.com/pin/create/button/?url=${url}&description=${title}`, '_blank');
                    break;
                case 'linkedin':
                    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, '_blank');
                    break;
                case 'email':
                    window.location.href = `mailto:?subject=${title}&body=Check out this article: ${url}`;
                    break;
            }
        });
    });
    
} else {
    // Article not found, redirect to home
    window.location.href = 'index.html';
}

