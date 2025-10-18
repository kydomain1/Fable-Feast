# Fable & Feast

A modern, magazine-style lifestyle blog featuring content across six categories: Fashion & Accessories, Health & Beauty, Home & Garden, Travel & Accommodation, Finance & Insurance, and Food & Beverage.

## Features

### Design & Style
- **Magazine/Editorial Design**: Clean layouts with high-quality imagery and sophisticated typography
- **Responsive Design**: Fully optimized for desktop, tablet, and mobile devices
- **Smooth Animations**: Elegant transitions and scroll effects throughout
- **Professional Color Scheme**: Neutral palette with category-specific accent colors

### Functionality
- **Category Filtering**: Dynamic filtering system for articles by category
- **Search Functionality**: Real-time article search by title and content
- **Pagination**: Multi-page navigation for article browsing
- **Social Media Integration**: Connected social media icons and sharing capabilities

### Content
- **5 Featured Articles**: In-depth content from January-August 2025
  1. Sustainable Fashion: The Future of Your Wardrobe (Fashion)
  2. The Complete Guide to Natural Skincare Routines (Health & Beauty)
  3. Transform Your Space: Modern Minimalist Interior Design (Home & Garden)
  4. Hidden Gems: Boutique Hotels Worth Discovering (Travel)
  5. Farm-to-Table: The Rise of Local Cuisine (Food & Beverage)

- **Product Reviews**: Curated recommendations with detailed reviews
  - Sustainable fashion brands
  - Natural skincare products
  - Home decor essentials
  - Travel gear

### Pages
- **Home Page** (`index.html`): Featured articles, category filtering, and article grid
- **Search Page** (`search.html`): Dedicated search interface with advanced filtering
- **Article Pages** (`article.html`): Individual article view with full content
- **Product Pages** (`product.html`): Product recommendations and buying guides
- **About Page** (`about.html`): Team introduction and company values
- **Contact Page** (`contact.html`): Contact form and information

## Project Structure

```
Fable & Feast/
├── index.html              # Home page
├── search.html             # Search page
├── article.html            # Article detail template
├── product.html            # Product review template
├── about.html              # About us page
├── contact.html            # Contact page
├── css/
│   ├── style.css          # Main styles
│   ├── search.css         # Search page styles
│   ├── article.css        # Article page styles
│   ├── product.css        # Product page styles
│   ├── about.css          # About page styles
│   └── contact.css        # Contact page styles
├── js/
│   ├── main.js            # Main JavaScript functionality
│   ├── search.js          # Search page logic
│   ├── articles-data.js   # Article content data
│   ├── article.js         # Article page logic
│   ├── products-data.js   # Product data
│   ├── product.js         # Product page logic
│   └── contact.js         # Contact form handling
└── README.md              # This file
```

## Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with Grid, Flexbox, animations
- **JavaScript (ES6+)**: Interactive functionality
- **Font Awesome 6**: Icons
- **Google Fonts**: Playfair Display & Lato typography
- **Unsplash**: High-quality imagery

## Getting Started

1. **Open the Website**
   - Simply open `index.html` in a modern web browser
   - No server or build process required

2. **Navigate the Site**
   - Browse articles by category using the filter buttons
   - Search for specific content using the search bar
   - Click on articles to read full content
   - Explore product recommendations and reviews

3. **Responsive Testing**
   - Resize your browser to see responsive design
   - Test on mobile devices for full mobile experience

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Opera

## Key Features Explained

### Category System
Articles and products are organized into 6 main categories:
- **Fashion & Accessories** (Pink badge)
- **Health & Beauty** (Green badge)
- **Home & Garden** (Orange badge)
- **Travel & Accommodation** (Blue badge)
- **Finance & Insurance** (Purple badge)
- **Food & Beverage** (Red badge)

### Search Functionality
- **Dedicated Search Page**: Full-featured search interface with advanced options
- **Quick Search**: Search bar in navigation redirects to search page
- **Content Type Filters**: Filter results by articles or products
- **Category Filters**: Narrow results by specific categories
- **Sort Options**: Sort by relevance, date, or popularity
- **Highlighted Results**: Search terms highlighted in results
- **Popular Searches**: Quick access to trending topics
- **Real-time Results**: Instant search as you type

### Pagination
- Navigate through multiple pages of content
- Previous/Next buttons
- Direct page number access

### Responsive Breakpoints
- Desktop: 1200px+
- Tablet: 768px - 1199px
- Mobile: <768px

## Customization

### Colors
Edit CSS variables in `css/style.css`:
```css
:root {
    --primary-color: #2c2c2c;
    --secondary-color: #d4af37;
    --accent-color: #c9a55a;
    /* ... */
}
```

### Adding Articles
Add new articles to `js/articles-data.js` following the existing format:
```javascript
const articlesData = {
    6: {
        id: 6,
        title: "Your Article Title",
        category: "category-name",
        // ... other properties
    }
}
```

### Adding Products
Add new products to `js/products-data.js` following the existing structure.

## Performance Optimization

- Optimized image loading
- Efficient CSS animations
- Minimal JavaScript dependencies
- Clean, semantic HTML

## Accessibility

- Semantic HTML5 elements
- ARIA labels where appropriate
- Keyboard navigation support
- Color contrast compliance

## Future Enhancements

Potential additions:
- Backend integration for dynamic content
- User authentication and comments
- Newsletter subscription backend
- Search autocomplete suggestions
- Search history tracking
- Article recommendations algorithm
- Social media feed integration
- Bookmarking and favorites system

## Credits

- **Design**: Magazine/editorial style inspiration
- **Images**: Unsplash & Pravatar
- **Icons**: Font Awesome
- **Fonts**: Google Fonts (Playfair Display, Lato)

## License

This project is created for demonstration purposes.

## Contact

For questions or feedback:
- General Inquiries: hello@fableandfeast.com
- Business & Partnerships: collaborate@fableandfeast.com
- Editorial Submissions: editor@fableandfeast.com

---

**Fable & Feast** - Stories Worth Sharing, Life Worth Savoring

