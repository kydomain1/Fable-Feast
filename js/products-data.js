// Products Data for Fable & Feast

const productsData = {
    1: {
        id: 1,
        title: "Best Sustainable Fashion Brands 2025",
        category: "fashion",
        categoryLabel: "Fashion & Accessories",
        intro: "Discover our carefully curated selection of sustainable fashion brands that prove style and ethics can coexist beautifully.",
        products: [
            {
                brand: "Patagonia",
                name: "Recycled Wool Sweater",
                image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&h=600&fit=crop",
                price: "$149",
                rating: 4.8,
                reviews: 342,
                badge: "Editor's Pick",
                description: "Crafted from 100% recycled wool, this timeless sweater combines warmth with environmental responsibility. Patagonia's commitment to sustainable practices shines through in every stitch.",
                features: [
                    "100% recycled wool material",
                    "Fair Trade Certified™ sewn",
                    "Lifetime warranty",
                    "Carbon-neutral shipping"
                ],
                link: "https://www.patagonia.com"
            },
            {
                brand: "Reformation",
                name: "Sustainable Denim Jeans",
                image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&h=600&fit=crop",
                price: "$128",
                rating: 4.6,
                reviews: 267,
                badge: "Best Value",
                description: "These jeans use 80% less water in production compared to conventional denim. Reformation's transparent supply chain ensures ethical manufacturing at every step.",
                features: [
                    "Low-impact denim production",
                    "Organic cotton blend",
                    "RefRecycling program eligible",
                    "Multiple size-inclusive fits"
                ],
                link: "https://www.thereformation.com"
            },
            {
                brand: "Veja",
                name: "Eco-Friendly Sneakers",
                image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&h=600&fit=crop",
                price: "$150",
                rating: 4.7,
                reviews: 521,
                badge: "Customer Favorite",
                description: "Made from organic cotton, wild rubber from the Amazon, and vegetable-tanned leather. Veja proves sustainable footwear can be stylish and comfortable.",
                features: [
                    "Wild rubber from Amazon",
                    "Organic cotton canvas",
                    "Chrome-free leather",
                    "Transparent pricing model"
                ],
                link: "https://www.veja-store.com"
            }
        ],
        buyingGuide: `
            <h3>What Makes Fashion Sustainable?</h3>
            <p>Sustainable fashion encompasses several key principles: environmentally-friendly materials, ethical labor practices, minimal waste production, and longevity of design. When shopping for sustainable fashion, look for certifications like Fair Trade, GOTS (Global Organic Textile Standard), and B Corp status.</p>
            
            <h3>Key Factors to Consider</h3>
            <ul>
                <li><strong>Materials:</strong> Prioritize organic cotton, recycled polyester, Tencel, and other eco-friendly fabrics</li>
                <li><strong>Transparency:</strong> Brands should openly share their supply chain and manufacturing processes</li>
                <li><strong>Durability:</strong> Quality construction ensures items last longer, reducing overall consumption</li>
                <li><strong>End-of-Life:</strong> Look for brands offering repair services or recycling programs</li>
            </ul>
            
            <h3>Making Sustainable Choices</h3>
            <p>Building a sustainable wardrobe doesn't happen overnight. Start by investing in versatile basics from ethical brands, care for your existing clothes properly to extend their life, and consider secondhand options for unique pieces. Remember, the most sustainable garment is often the one already in your closet.</p>
        `
    },
    
    2: {
        id: 2,
        title: "Top Natural Skincare Products",
        category: "health",
        categoryLabel: "Health & Beauty",
        intro: "Expert-tested natural skincare products that deliver visible results without harsh chemicals or synthetic ingredients.",
        products: [
            {
                brand: "Tata Harper",
                name: "Regenerating Cleanser",
                image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=800&h=600&fit=crop",
                price: "$88",
                rating: 4.9,
                reviews: 438,
                badge: "Best Overall",
                description: "This award-winning cleanser gently exfoliates while delivering nourishing botanicals. Made on Tata Harper's Vermont farm with 100% natural ingredients.",
                features: [
                    "Apricot seed powder exfoliation",
                    "23 high-performance ingredients",
                    "100% natural and non-toxic",
                    "Suitable for all skin types"
                ],
                link: "https://www.tataharperskincare.com"
            },
            {
                brand: "Drunk Elephant",
                name: "Virgin Marula Oil",
                image: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=800&h=600&fit=crop",
                price: "$72",
                rating: 4.7,
                reviews: 892,
                badge: "Editor's Pick",
                description: "Pure, cold-pressed marula oil rich in antioxidants and omega fatty acids. This single-ingredient oil absorbs quickly and works for face, body, and hair.",
                features: [
                    "Single-ingredient formula",
                    "High in antioxidants",
                    "Fast-absorbing texture",
                    "Multi-purpose use"
                ],
                link: "https://www.drunkelephant.com"
            },
            {
                brand: "Herbivore Botanicals",
                name: "Blue Tansy Mask",
                image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop",
                price: "$48",
                rating: 4.8,
                reviews: 615,
                badge: "Best for Sensitive Skin",
                description: "This clarifying mask uses blue tansy and white willow bark to gently resurface skin. Perfect for sensitive or acne-prone skin types.",
                features: [
                    "Blue tansy for clarity",
                    "White willow bark exfoliation",
                    "Cruelty-free and vegan",
                    "Gentle enough for sensitive skin"
                ],
                link: "https://www.herbivorebotanicals.com"
            }
        ],
        buyingGuide: `
            <h3>Understanding Natural Skincare</h3>
            <p>Natural skincare uses plant-based ingredients and avoids synthetic chemicals like parabens, sulfates, and phthalates. However, "natural" isn't regulated, so it's important to read ingredient lists carefully and look for third-party certifications.</p>
            
            <h3>Choosing Products for Your Skin Type</h3>
            <ul>
                <li><strong>Dry Skin:</strong> Look for rich oils like marula, rosehip, and shea butter</li>
                <li><strong>Oily Skin:</strong> Lightweight options with jojoba oil, tea tree, and witch hazel</li>
                <li><strong>Sensitive Skin:</strong> Gentle ingredients like chamomile, oat, and aloe vera</li>
                <li><strong>Combination Skin:</strong> Balanced formulas with hyaluronic acid and niacinamide</li>
            </ul>
            
            <h3>Active Natural Ingredients</h3>
            <p>Effective natural skincare contains active botanical ingredients that address specific concerns. Vitamin C from kakadu plum brightens, bakuchiol (natural retinol) reduces fine lines, and willow bark gently exfoliates. Don't be fooled by products with just a few token natural ingredients—check that active ingredients are high on the ingredient list.</p>
        `
    },
    
    3: {
        id: 3,
        title: "Must-Have Home Decor Items",
        category: "home",
        categoryLabel: "Home & Garden",
        intro: "Transform your living space with these essential home decor pieces that combine functionality with timeless style.",
        products: [
            {
                brand: "Article",
                name: "Mid-Century Modern Sofa",
                image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&h=600&fit=crop",
                price: "$1,299",
                rating: 4.8,
                reviews: 234,
                badge: "Investment Piece",
                description: "This iconic sofa features clean lines, tapered legs, and premium upholstery. Built to last with solid wood frame and high-density foam cushioning.",
                features: [
                    "Solid wood frame construction",
                    "High-density foam cushions",
                    "Multiple fabric options",
                    "Easy assembly"
                ],
                link: "https://www.article.com"
            },
            {
                brand: "West Elm",
                name: "Modern Ceramic Table Lamp",
                image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&h=600&fit=crop",
                price: "$149",
                rating: 4.6,
                reviews: 187,
                badge: "Best Design",
                description: "Handcrafted ceramic base with organic shape and reactive glaze finish. Each piece is unique. Includes linen shade and LED-compatible socket.",
                features: [
                    "Handcrafted ceramic",
                    "Unique reactive glaze",
                    "Linen shade included",
                    "LED compatible"
                ],
                link: "https://www.westelm.com"
            },
            {
                brand: "Ruggable",
                name: "Washable Area Rug",
                image: "https://images.unsplash.com/photo-1600494603989-9650cf6ddd3d?w=800&h=600&fit=crop",
                price: "$279",
                rating: 4.9,
                reviews: 1243,
                badge: "Most Practical",
                description: "Revolutionary 2-piece system allows you to machine wash this rug at home. Stain-resistant, pet-friendly, and available in hundreds of patterns.",
                features: [
                    "Machine washable",
                    "2-piece system",
                    "Non-slip backing",
                    "Pet and kid friendly"
                ],
                link: "https://www.ruggable.com"
            }
        ],
        buyingGuide: `
            <h3>Creating a Cohesive Look</h3>
            <p>Great home decor starts with a clear vision. Choose a consistent color palette (typically 3-4 colors), select a dominant style (modern, traditional, eclectic), and ensure pieces complement rather than compete. Quality over quantity always applies—a few well-chosen pieces make more impact than numerous mediocre items.</p>
            
            <h3>Essential Categories</h3>
            <ul>
                <li><strong>Anchor Pieces:</strong> Sofa, dining table, bed—invest in quality for daily-use items</li>
                <li><strong>Lighting:</strong> Layer ambient, task, and accent lighting for functionality and mood</li>
                <li><strong>Textiles:</strong> Rugs, curtains, and throw pillows add warmth and texture</li>
                <li><strong>Storage:</strong> Beautiful storage solutions keep spaces organized and serene</li>
            </ul>
            
            <h3>Shopping Smart</h3>
            <p>Measure your space carefully before purchasing furniture—what looks perfect in a showroom might overwhelm a small room. Consider traffic flow and functionality alongside aesthetics. For major purchases, request fabric samples or use visualization tools to ensure pieces work in your space. Don't rush—living with a room for a while helps you understand what you truly need.</p>
        `
    },
    
    4: {
        id: 4,
        title: "Essential Travel Gear for 2025",
        category: "travel",
        categoryLabel: "Travel & Accommodation",
        intro: "Upgrade your travel experience with these innovative, practical items that make every journey smoother and more enjoyable.",
        products: [
            {
                brand: "Away",
                name: "Expandable Carry-On",
                image: "https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=800&h=600&fit=crop",
                price: "$295",
                rating: 4.7,
                reviews: 3421,
                badge: "Best Luggage",
                description: "Durable polycarbonate shell with 360° spinner wheels and TSA-approved lock. Features interior compression system and built-in USB charging port.",
                features: [
                    "Expandable by 2 inches",
                    "360° spinner wheels",
                    "Built-in USB port",
                    "Lifetime warranty"
                ],
                link: "https://www.awaytravel.com"
            },
            {
                brand: "Peak Design",
                name: "Travel Backpack 45L",
                image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&h=600&fit=crop",
                price: "$299",
                rating: 4.9,
                reviews: 892,
                badge: "Editor's Pick",
                description: "Ultra-versatile backpack that works as carry-on, camera bag, or daypack. Weatherproof, expandable, and features innovative magnetic closure system.",
                features: [
                    "Weatherproof construction",
                    "Expandable 35-45L capacity",
                    "Magnetic closure system",
                    "Laptop and camera protection"
                ],
                link: "https://www.peakdesign.com"
            },
            {
                brand: "Bellroy",
                name: "Travel Wallet",
                image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=800&h=600&fit=crop",
                price: "$129",
                rating: 4.8,
                reviews: 567,
                badge: "Most Organized",
                description: "Premium leather wallet with dedicated slots for passport, cards, currency, and SIM cards. RFID-protected for security.",
                features: [
                    "Premium leather",
                    "RFID protection",
                    "Passport holder",
                    "Environmental leather certification"
                ],
                link: "https://www.bellroy.com"
            }
        ],
        buyingGuide: `
            <h3>Building Your Travel Kit</h3>
            <p>The perfect travel gear balances durability, functionality, and packability. Invest in quality items that will last through countless trips rather than replacing cheap gear frequently. Consider your typical travel style—business travelers have different needs than adventure seekers.</p>
            
            <h3>Must-Have Categories</h3>
            <ul>
                <li><strong>Luggage:</strong> One quality carry-on often suffices; add checked bag only if needed regularly</li>
                <li><strong>Organization:</strong> Packing cubes, toiletry bag, and tech organizer keep belongings tidy</li>
                <li><strong>Tech:</strong> Universal adapter, portable charger, and noise-canceling headphones</li>
                <li><strong>Comfort:</strong> Travel pillow, eye mask, and compression socks for long flights</li>
            </ul>
            
            <h3>Quality Indicators</h3>
            <p>Look for robust zippers (YKK brand is reliable), durable materials like ballistic nylon or polycarbonate, and strong warranties. Water resistance matters more than full waterproofing for most travelers. Avoid gear with too many features—complexity often means more things to break. The best travel gear disappears into your routine, working effortlessly trip after trip.</p>
        `
    }
};

