# Fable & Feast - Project Structure

## Directory Organization

```
D:\Fable & Feast\
│
├── 📄 index.html                 # Main homepage
├── 📄 search.html                # Search page with advanced filtering
├── 📄 about.html                 # About us page
├── 📄 contact.html               # Contact page with form
├── 📄 article.html               # Article detail template
├── 📄 product.html               # Product review template
├── 📄 privacy.html               # Privacy policy
├── 📄 terms.html                 # Terms of service
├── 📄 advertise.html             # Advertising opportunities
├── 📄 README.md                  # Project overview (you are here!)
│
├── 📁 css/                       # Stylesheets
│   ├── style.css                 # Main global styles (used by all pages)
│   ├── search.css                # Search page specific styles
│   ├── about.css                 # About/info pages styles
│   ├── article.css               # Article page styles
│   ├── contact.css               # Contact page styles
│   └── product.css               # Product page styles
│
├── 📁 js/                        # JavaScript files
│   ├── main.js                   # Core functionality (navigation, search, etc.)
│   ├── search.js                 # Search page logic and filtering
│   ├── articles-data.js          # Article content database
│   ├── article.js                # Article page rendering logic
│   ├── products-data.js          # Product information database
│   ├── product.js                # Product page rendering logic
│   └── contact.js                # Contact form validation and handling
│
├── 📁 assets/                    # Static assets folder
│   └── (currently empty - for future images, icons, etc.)
│
└── 📁 docs/                      # Project documentation
    ├── README.md                 # Complete project documentation
    ├── QUICK_START.md            # Quick start guide for users
    ├── link-check-report.md      # Link validation report
    └── PROJECT_STRUCTURE.md      # This file
```

---

## File Details

### HTML Pages

#### Core Pages
- **index.html** - Homepage with featured articles, category filters, and article grid
- **search.html** - Dedicated search interface with type/category filters and sorting
- **article.html** - Template for displaying individual article content
- **product.html** - Template for product reviews and recommendations

#### Information Pages
- **about.html** - Team introduction, mission, and values
- **contact.html** - Contact form with multiple inquiry categories
- **privacy.html** - Privacy policy and data protection information
- **terms.html** - Terms of service and legal information
- **advertise.html** - Advertising opportunities and media kit information

### CSS Files

| File | Purpose | Used By |
|------|---------|---------|
| **style.css** | Global styles, layout, navigation, footer | All pages |
| **search.css** | Search interface, filters, results grid | search.html |
| **about.css** | Hero sections, team profiles, info layouts | about.html, privacy.html, terms.html, advertise.html |
| **article.css** | Article formatting, typography, related articles | article.html |
| **contact.css** | Form styling, info blocks, FAQ sections | contact.html |
| **product.css** | Product cards, reviews, buying guides | product.html |

### JavaScript Files

| File | Purpose | Used By |
|------|---------|---------|
| **main.js** | Navigation, mobile menu, search redirect, animations | All pages |
| **search.js** | Search logic, filtering, sorting, result display | search.html |
| **articles-data.js** | Article content database (5 articles) | article.html, search.html |
| **article.js** | Load and display article content dynamically | article.html |
| **products-data.js** | Product collections database (4 collections) | product.html, search.html |
| **product.js** | Load and display product reviews | product.html |
| **contact.js** | Form validation and submission handling | contact.html |

---

## Content Categories

The website organizes content into 6 main categories:

1. **Fashion & Accessories** (Pink badge #e91e63)
2. **Health & Beauty** (Green badge #4caf50)
3. **Home & Garden** (Orange badge #ff9800)
4. **Travel & Accommodation** (Blue badge #2196f3)
5. **Finance & Insurance** (Purple badge #9c27b0)
6. **Food & Beverage** (Red badge #f44336)

---

## Data Structure

### Articles Data (`js/articles-data.js`)

```javascript
articlesData = {
    1: { // Sustainable Fashion
        id, title, category, categoryLabel,
        date, readTime, author, featuredImage,
        intro, content
    },
    2: { // Natural Skincare
        // ... same structure
    },
    // ... articles 3-5
}
```

### Products Data (`js/products-data.js`)

```javascript
productsData = {
    1: { // Sustainable Fashion Brands
        id, title, category, categoryLabel,
        intro, products: [
            { brand, name, image, price, rating, reviews, badge, description, features, link }
        ],
        buyingGuide
    },
    // ... collections 2-4
}
```

---

## External Dependencies

### CDN Resources
- **Font Awesome 6.4.0** - Icons
  - URL: https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css
  
- **Google Fonts** - Typography
  - Playfair Display (serif) - Headlines
  - Lato (sans-serif) - Body text
  - URL: https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;800&family=Lato:wght@300;400;700&display=swap

### Image Sources
- **Unsplash** - All article and product images
- **Pravatar** - Author avatars

---

## Navigation Structure

```
Header
├── Logo (links to index.html)
├── Main Navigation
│   ├── Home
│   ├── Categories (dropdown)
│   │   ├── Fashion & Accessories
│   │   ├── Health & Beauty
│   │   ├── Home & Garden
│   │   ├── Travel & Accommodation
│   │   ├── Finance & Insurance
│   │   └── Food & Beverage
│   ├── About
│   └── Contact
└── Search Box (redirects to search.html)

Footer
├── About Column (description + social links)
├── Categories Column (all 6 categories)
├── Quick Links Column
│   ├── About Us
│   ├── Contact
│   ├── Search
│   ├── Privacy Policy
│   ├── Terms of Service
│   └── Advertise
└── Contact Column (3 email addresses)
```

---

## Responsive Breakpoints

- **Desktop:** 1200px+
- **Tablet:** 768px - 1199px
- **Mobile:** < 768px

Mobile optimizations include:
- Hamburger menu
- Single-column layouts
- Touch-friendly buttons
- Optimized images

---

## Key Features Implementation

### Search Functionality
- **Location:** Integrated in header (all pages) + dedicated search.html
- **Features:**
  - Real-time search across articles and products
  - Type filtering (All/Articles/Products)
  - Category filtering (6 categories)
  - Sort options (Relevance/Date/Popularity)
  - Search term highlighting
  - Popular search suggestions
  - URL parameter support (shareable searches)

### Category Filtering
- **Location:** index.html
- **Functionality:** Filter articles by category with smooth animations

### Newsletter Subscription
- **Location:** Footer (all pages) + dedicated section (contact.html)
- **Status:** Frontend only (no backend integration)

### Contact Form
- **Location:** contact.html
- **Features:**
  - Name, email, subject, category, message fields
  - Client-side validation
  - Success message (no actual email sent)

---

## Browser Compatibility

✅ **Tested and working on:**
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Opera (latest)

---

## Performance Considerations

- Minimal external dependencies (2 CDN links only)
- Efficient CSS with no preprocessors
- Vanilla JavaScript (no frameworks)
- Lazy loading for images
- Optimized animations with CSS transitions
- Clean, semantic HTML

---

## Future Enhancements

Potential additions:
- Backend integration for forms and newsletter
- User authentication and comments
- Actual image assets in `/assets` folder
- Search autocomplete
- More articles and product reviews
- Bookmark/favorites functionality
- Dark mode toggle

---

## Maintenance

### Adding New Articles
1. Edit `js/articles-data.js`
2. Add new article object with incremented ID
3. Follow existing data structure
4. Include all required fields

### Adding New Products
1. Edit `js/products-data.js`
2. Add new product collection with incremented ID
3. Follow existing data structure
4. Include product array and buying guide

### Updating Styles
- Global changes: `css/style.css`
- Page-specific: respective CSS file
- Variables defined in `:root` of `style.css`

---

*Last Updated: October 18, 2025*

