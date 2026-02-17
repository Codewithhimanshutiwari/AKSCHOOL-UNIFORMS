// Enhanced Products Page JavaScript with Search and Dropdown Filters

// Enhanced Product data - Comprehensive product catalog (FIXED VERSION)
const products = {
    // School Uniforms - Shirts (REMOVED DUPLICATES)
    'school-shirts-half': {
        name: 'School Shirts - Half Sleeves',
        image: 'images/shirts/school-shirt-half-sleeves.png',
        description: 'Premium cotton half sleeve school shirts available in various colors. Durable, comfortable, and perfect for daily school use.',
        minOrder: 100,
        category: 'uniforms',
        subcategory: 'shirts',
        keywords: ['school', 'shirts', 'half', 'sleeves', 'uniform', 'cotton']
    },
    'school-shirts-full': {
        name: 'School Shirts - Full Sleeves',
        image: 'https://via.placeholder.com/300x300?text=School+Shirt+Full+Sleeves',
        description: 'Premium cotton full sleeve school shirts available in various colors. Durable, comfortable, and perfect for daily school use.',
        minOrder: 100,
        category: 'uniforms',
        subcategory: 'shirts',
        keywords: ['school', 'shirts', 'full', 'sleeves', 'uniform', 'cotton']
    },
    
    // All Specific Shirts from HTML
    'red-orange-checked': {
        name: 'Red & Orange Checked Formal Shirt',
        image: 'images/shirts/s-13.png',
        description: 'Premium cotton school shirt with red & orange checks',
        minOrder: 100,
        category: 'uniforms',
        subcategory: 'shirts',
        keywords: ['red', 'orange', 'checked', 'formal', 'shirt', 'school', 'uniform', 'cotton']
    },
    'blue-white-check': {
        name: 'Blue & White Large Check Shirt',
        image: 'images/shirts/s-12.png',
        description: 'Stylish blue and white checked school shirt',
        minOrder: 100,
        category: 'uniforms',
        subcategory: 'shirts',
        keywords: ['blue', 'white', 'large', 'check', 'shirt', 'school', 'uniform', 'stylish']
    },
    'red-black-check': {
        name: 'Red & Black Check Shirt with Contrast Collar',
        image: 'images/shirts/s-11.png',
        description: 'Durable cotton school shirt with red & black checks',
        minOrder: 100,
        category: 'uniforms',
        subcategory: 'shirts',
        keywords: ['red', 'black', 'check', 'shirt', 'contrast', 'collar', 'durable', 'cotton', 'school']
    },
    'brown-orange-check': {
        name: 'Light Brown & Orange Checked Shirt',
        image: 'images/shirts/s-10.png',
        description: 'Smart school shirt with light brown & orange checks',
        minOrder: 100,
        category: 'uniforms',
        subcategory: 'shirts',
        keywords: ['light', 'brown', 'orange', 'checked', 'shirt', 'smart', 'school']
    },
    'orange-white-check': {
        name: 'Orange & White Small Checked Shirt',
        image: 'images/shirts/s-9.png',
        description: 'Classic orange and white checked cotton school shirt',
        minOrder: 100,
        category: 'uniforms',
        subcategory: 'shirts',
        keywords: ['orange', 'white', 'small', 'checked', 'shirt', 'classic', 'cotton', 'school']
    },
    'blue-striped': {
        name: 'Blue Striped Formal Shirt',
        image: 'images/shirts/s-8.png',
        description: 'Premium cotton blue striped full sleeve school shirt',
        minOrder: 100,
        category: 'uniforms',
        subcategory: 'shirts',
        keywords: ['blue', 'striped', 'formal', 'shirt', 'premium', 'cotton', 'full', 'sleeve', 'school']
    },
    'white-formal': {
        name: 'Plain White Formal Shirt',
        image: 'images/shirts/s-7.png',
        description: 'Classic plain white full sleeve school shirt',
        minOrder: 100,
        category: 'uniforms',
        subcategory: 'shirts',
        keywords: ['plain', 'white', 'formal', 'shirt', 'classic', 'full', 'sleeve', 'school']
    },
    'grey-white-check': {
        name: 'Grey & White Small Check Shirt',
        image: 'images/shirts/s-6.png',
        description: 'Premium grey & white small check school shirt',
        minOrder: 100,
        category: 'uniforms',
        subcategory: 'shirts',
        keywords: ['grey', 'white', 'small', 'check', 'shirt', 'premium', 'school']
    },
    'maroon-black-check': {
        name: 'Maroon & Black Checked Shirt',
        image: 'images/shirts/s-5.png',
        description: 'Comfortable maroon and black checked school shirt',
        minOrder: 100,
        category: 'uniforms',
        subcategory: 'shirts',
        keywords: ['maroon', 'black', 'checked', 'shirt', 'comfortable', 'school']
    },
    'royal-blue-formal': {
        name: 'Plain Royal Blue Formal Shirt',
        image: 'images/shirts/s-4.png',
        description: 'Bright plain royal blue school shirt',
        minOrder: 100,
        category: 'uniforms',
        subcategory: 'shirts',
        keywords: ['plain', 'royal', 'blue', 'formal', 'shirt', 'bright', 'school']
    },
    'red-blue-check': {
        name: 'Red & Blue Checked Shirt',
        image: 'images/shirts/s-3.png',
        description: 'Vibrant red and blue checked cotton school shirt',
        minOrder: 100,
        category: 'uniforms',
        subcategory: 'shirts',
        keywords: ['red', 'blue', 'checked', 'shirt', 'vibrant', 'cotton', 'school']
    },
    'plain-beige': {
        name: 'Plain Beige Shirt',
        image: 'images/shirts/s-2.png',
        description: 'Premium beige plain cotton school shirt',
        minOrder: 100,
        category: 'uniforms',
        subcategory: 'shirts',
        keywords: ['plain', 'beige', 'shirt', 'premium', 'cotton', 'school']
    },
    'yellow-black-check': {
        name: 'Yellow & Black Large Check Shirt',
        image: 'images/shirts/s-1.png',
        description: 'Bold yellow and black checked cotton school shirt',
        minOrder: 100,
        category: 'uniforms',
        subcategory: 'shirts',
        keywords: ['yellow', 'black', 'large', 'check', 'shirt', 'bold', 'cotton', 'school']
    },
    'green-black-half-sleeve': {
        name: 'Green & Black Check Half-Sleeve School Shirt',
        image: 'images/shirts/school-shirt-half-sleeves.png',
        description: 'Half sleeve school shirt with green & black checks',
        minOrder: 100,
        category: 'uniforms',
        subcategory: 'shirts',
        keywords: ['green', 'black', 'check', 'half', 'sleeve', 'school', 'shirt']
    },
    
    // School Uniforms - Other Items
    'plain-pants': {
        name: 'Plain Pants',
        image: 'https://via.placeholder.com/300x300?text=Plain+Pants',
        description: 'Durable plain formal pants for schools. Made with high-quality fabric that maintains shape and color.',
        minOrder: 100,
        category: 'uniforms',
        subcategory: 'pants',
        keywords: ['plain', 'pants', 'formal', 'school', 'uniform']
    },
    'check-pants': {
        name: 'Check Pants',
        image: 'https://via.placeholder.com/300x300?text=Check+Pants',
        description: 'Stylish check pattern formal pants for schools. Made with high-quality fabric that maintains shape and color.',
        minOrder: 100,
        category: 'uniforms',
        subcategory: 'pants',
        keywords: ['check', 'pants', 'pattern', 'formal', 'school', 'uniform']
    },
    'plain-skirts': {
        name: 'Plain Skirts',
        image: 'https://via.placeholder.com/300x300?text=Plain+Skirt',
        description: 'Comfortable plain pleated skirts for school uniforms. Available in various lengths and colors.',
        minOrder: 100,
        category: 'uniforms',
        subcategory: 'skirts',
        keywords: ['plain', 'skirts', 'pleated', 'school', 'uniform', 'girls']
    },
    'check-skirts': {
        name: 'Check Skirts',
        image: 'https://via.placeholder.com/300x300?text=Check+Skirt',
        description: 'Stylish check pattern pleated skirts for school uniforms. Available in various lengths and colors.',
        minOrder: 100,
        category: 'uniforms',
        subcategory: 'skirts',
        keywords: ['check', 'skirts', 'pattern', 'pleated', 'school', 'uniform', 'girls']
    },
    'plain-tunics': {
        name: 'Plain Tunics',
        image: 'https://via.placeholder.com/300x300?text=Plain+Tunic',
        description: 'Comfortable plain tunics for school uniforms. Made with premium fabric for all-day comfort.',
        minOrder: 100,
        category: 'uniforms',
        subcategory: 'tunics',
        keywords: ['plain', 'tunics', 'school', 'uniform', 'comfort']
    },
    'check-tunics': {
        name: 'Check Tunics',
        image: 'https://via.placeholder.com/300x300?text=Check+Tunic',
        description: 'Stylish check pattern tunics for school uniforms. Made with premium fabric for all-day comfort.',
        minOrder: 100,
        category: 'uniforms',
        subcategory: 'tunics',
        keywords: ['check', 'tunics', 'pattern', 'school', 'uniform']
    },
    'plain-nickers': {
        name: 'Plain Nickers',
        image: 'https://via.placeholder.com/300x300?text=Plain+Nicker',
        description: 'Comfortable plain nickers for school uniforms. Perfect for younger students with excellent durability.',
        minOrder: 100,
        category: 'uniforms',
        subcategory: 'nickers',
        keywords: ['plain', 'nickers', 'school', 'uniform', 'kids']
    },
    'check-nickers': {
        name: 'Check Nickers',
        image: 'https://via.placeholder.com/300x300?text=Check+Nicker',
        description: 'Stylish check pattern nickers for school uniforms. Perfect for younger students with excellent durability.',
        minOrder: 100,
        category: 'uniforms',
        subcategory: 'nickers',
        keywords: ['check', 'nickers', 'pattern', 'school', 'uniform', 'kids']
    },
    
    // T-Shirts
    'tshirts': {
        name: 'Custom T-Shirts',
        image: 'https://via.placeholder.com/300x300?text=Custom+T-Shirts',
        description: 'Custom t-shirts with logo printing or embroidery. Various colors and sizes available for bulk orders.',
        minOrder: 100,
        category: 'tshirts',
        keywords: ['custom', 'tshirts', 't-shirts', 'logo', 'printing', 'embroidery']
    },
    
    // Track Lowers
    'lowers': {
        name: 'Track Lowers',
        image: 'https://via.placeholder.com/300x300?text=Track+Lowers',
        description: 'Comfortable track lowers for sports activities. Made with breathable fabric for maximum comfort.',
        minOrder: 100,
        category: 'lowers',
        keywords: ['track', 'lowers', 'sports', 'comfortable', 'breathable']
    },
    
    // Lab Coats
    'labCoats': {
        name: 'Lab Coats',
        image: 'https://via.placeholder.com/300x300?text=Lab+Coats',
        description: 'Premium quality laboratory coats for science students. Made with durable, easy-to-clean fabric.',
        minOrder: 30,
        category: 'labCoats',
        keywords: ['lab', 'coats', 'laboratory', 'science', 'medical', 'white']
    },
    
    // Winter & Formal Coats
    'winter-coats': {
        name: 'Winter Coats',
        image: 'https://via.placeholder.com/300x300?text=Winter+Coats',
        description: 'Warm and comfortable winter coats for cold weather protection.',
        minOrder: 100,
        category: 'coats',
        keywords: ['winter', 'coats', 'warm', 'cold', 'weather', 'protection']
    },
    'formal-coats': {
        name: 'Formal Coats',
        image: 'https://via.placeholder.com/300x300?text=Formal+Coats',
        description: 'Elegant formal coats for special occasions and professional events.',
        minOrder: 20,
        category: 'coats',
        keywords: ['formal', 'coats', 'elegant', 'professional', 'special', 'occasions']
    },
    
    // Sports Wear
    'judo-karate-dress': {
        name: 'Judo Karate Dress',
        image: 'https://via.placeholder.com/300x300?text=Judo+Karate+Dress',
        description: 'Traditional martial arts uniforms for judo and karate. Made with strong, flexible fabric for optimal performance.',
        minOrder: 100,
        category: 'sportswear',
        keywords: ['judo', 'karate', 'martial', 'arts', 'dress', 'traditional', 'sports']
    },
    'track-suits': {
        name: 'Track Suits',
        image: 'https://via.placeholder.com/300x300?text=Track+Suits',
        description: 'Complete sports track suits for schools and sports teams. Comfortable and durable material for athletic activities.',
        minOrder: 30,
        category: 'sportswear',
        keywords: ['track', 'suits', 'sports', 'athletic', 'comfortable', 'teams']
    },
    
    // Track Suits (Specific ones from HTML)
    'red-navy-sports-tracksuit': {
        name: 'Red & Navy Sports Tracksuit',
        image: 'images/tracksuit/superpoly-tracksuit-12.jpg',
        description: 'Comfortable poly fabric tracksuit for sports & training',
        minOrder: 30,
        category: 'sportswear',
        keywords: ['red', 'navy', 'sports', 'tracksuit', 'poly', 'fabric', 'training']
    },
    'royal-blue-contrast-zip-tracksuit': {
        name: 'Royal Blue Contrast Zip Tracksuit',
        image: 'images/tracksuit/superpoly-tracksuit-1.jpg',
        description: 'Stylish royal blue contrast design with zipper',
        minOrder: 30,
        category: 'sportswear',
        keywords: ['royal', 'blue', 'contrast', 'zip', 'tracksuit', 'stylish']
    },
    'navy-white-sports-tracksuit': {
        name: 'Navy & White Sports Tracksuit',
        image: 'images/tracksuit/superpoly-tracksuit-2.jpg',
        description: 'Classic navy & white contrast tracksuit',
        minOrder: 30,
        category: 'sportswear',
        keywords: ['navy', 'white', 'sports', 'tracksuit', 'classic', 'contrast']
    },
    'blue-triple-stripe-training-tracksuit': {
        name: 'Blue Triple Stripe Training Tracksuit',
        image: 'images/tracksuit/superpoly-tracksuit-3.jpg',
        description: 'Blue sports tracksuit with triple white stripes',
        minOrder: 30,
        category: 'sportswear',
        keywords: ['blue', 'triple', 'stripe', 'training', 'tracksuit', 'white', 'stripes']
    },
    'green-black-sports-tracksuit': {
        name: 'Green & Black Sports Tracksuit',
        image: 'images/tracksuit/superpoly-tracksuit-4.jpg',
        description: 'Sporty green with black contrast design',
        minOrder: 30,
        category: 'sportswear',
        keywords: ['green', 'black', 'sports', 'tracksuit', 'contrast']
    },
    'grey-navy-panelled-tracksuit': {
        name: 'Grey & Navy Panelled Tracksuit',
        image: 'images/tracksuit/superpoly-tracksuit-5.jpg',
        description: 'Stylish grey & navy sportswear panel design',
        minOrder: 30,
        category: 'sportswear',
        keywords: ['grey', 'navy', 'panelled', 'tracksuit', 'stylish', 'sportswear']
    },
    'sky-blue-sports-tracksuit': {
        name: 'Sky Blue Sports Tracksuit',
        image: 'images/tracksuit/superpoly-tracksuit-6.jpg',
        description: 'Lightweight sky blue tracksuit for training',
        minOrder: 30,
        category: 'sportswear',
        keywords: ['sky', 'blue', 'sports', 'tracksuit', 'lightweight', 'training']
    },
    'black-blue-contrast-tracksuit': {
        name: 'Black & Blue Contrast Tracksuit',
        image: 'images/tracksuit/superpoly-tracksuit-7.jpg',
        description: 'Bold black & blue contrast style',
        minOrder: 30,
        category: 'sportswear',
        keywords: ['black', 'leather', 'school', 'belt', 'premium', 'genuine', 'uniform']
    },
'premium-woven-school-belts-striped': {
    name: 'Premium Woven School Belts (Striped Patterns)',
    image: 'images/belts/b-1.jpg',
    description: 'Durable woven school belts with multi-colored striped patterns for uniforms',
    minOrder: 100,
    category: 'accessories',
    subcategory: 'belts',
    keywords: ['woven', 'striped', 'school', 'belt', 'uniform', 'durable', 'premium']
},
'custom-school-logo-belts': {
    name: 'Customized School Logo Belts (Printed Buckle Design)',
    image: 'images/belts/b-2.jpg',
    description: 'High-quality school belts with customized logos and printed buckle design',
    minOrder: 100,
    category: 'accessories',
    subcategory: 'belts',
    keywords: ['custom', 'logo', 'school', 'belt', 'printed', 'buckle', 'uniform']
},
'plain-color-school-belts': {
    name: 'Plain Color School Belts Collection',
    image: 'images/belts/b-3.jpg',
    description: 'Solid color school belts available in multiple shades for school uniforms',
    minOrder: 100,
    category: 'accessories',
    subcategory: 'belts',
    keywords: ['plain', 'solid', 'color', 'school', 'belt', 'uniform', 'collection']
},
'striped-elastic-school-belts': {
    name: 'Striped Elastic School Belts with Metal Buckles',
    image: 'images/belts/b-4.jpg',
    description: 'Elastic school belts with classic striped design and durable metal buckles',
    minOrder: 100,
    category: 'accessories',
    subcategory: 'belts',
    keywords: ['striped', 'elastic', 'school', 'belt', 'metal', 'buckle', 'uniform']
},
'classic-multi-stripe-school-belts': {
    name: 'Classic Multi-Stripe School Belts with Metal Buckles',
    image: 'images/belts/b-5.jpg',
    description: 'Traditional school belts featuring multi-stripe design and sturdy metal buckles',
    minOrder: 100,
    category: 'accessories',
    subcategory: 'belts',
    keywords: ['multi-stripe', 'classic', 'school', 'belt', 'metal', 'buckle', 'uniform']
},

    
    // Accessories - Socks
    'socks': {
        name: 'School Socks',
        image: 'https://via.placeholder.com/300x300?text=School+Socks',
        description: 'Comfortable school socks made with quality cotton blend. Available in various colors and patterns.',
        minOrder: 100,
        category: 'accessories',
        subcategory: 'socks',
        keywords: ['school', 'socks', 'comfortable', 'cotton', 'colors', 'patterns']
    }
};

// Application state
let currentFilter = 'all';
let searchTerm = '';
let isFiltering = false;

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM Content Loaded - Initializing enhanced page...');
    
    // Initialize core functions
    initializeFilters();
    initializeSearch();
    initializeCategoryDropdown();
    setupInquiryForm();
    setupRealTimeValidation();
    addProductCardEffects();
    
    console.log('Enhanced page initialization complete');
});

// Initialize search functionality
function initializeSearch() {
    const searchInput = document.getElementById('productSearch');
    const clearSearchBtn = document.getElementById('clearSearch');
    
    if (searchInput) {
        // Real-time search with debouncing
        let searchTimeout;
        searchInput.addEventListener('input', function(e) {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                searchTerm = this.value.toLowerCase().trim();
                console.log('Search term:', searchTerm);
                applyAllFilters();
            }, 300); // 300ms delay for better performance
        });
        
        // Search on Enter key
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                searchTerm = this.value.toLowerCase().trim();
                applyAllFilters();
            }
        });
    }
    
    if (clearSearchBtn) {
        clearSearchBtn.addEventListener('click', function() {
            if (searchInput) {
                searchInput.value = '';
                searchTerm = '';
                applyAllFilters();
                searchInput.focus();
            }
        });
    }
}

// Initialize category dropdown
function initializeCategoryDropdown() {
    const categoryDropdown = document.getElementById('categoryDropdown');
    
    if (categoryDropdown) {
        categoryDropdown.addEventListener('change', function() {
            currentFilter = this.value;
            console.log('Category dropdown changed to:', currentFilter);
            
            // Update button states
            updateFilterButtons(currentFilter);
            applyAllFilters();
        });
    }
}

// Apply all filters (search + category) - IMPROVED VERSION
function applyAllFilters() {
    console.log('Applying all filters - Category:', currentFilter, 'Search:', searchTerm);
    
    isFiltering = true;
    
    // Find product items
    const productItems = document.querySelectorAll('.product-item, [data-category], .product-card, .card');
    console.log('Found product items:', productItems.length);
    
    let visibleCount = 0;
    let filteredByCategory = 0;
    let filteredBySearch = 0;
    
    // Filter products
    productItems.forEach((item, index) => {
        let itemCategory = item.getAttribute('data-category') || 'unknown';
        let itemName = item.getAttribute('data-name') || '';
        let cardTitle = item.querySelector('.card-title, h5, h4, .product-name')?.textContent.toLowerCase() || '';
        let cardDescription = item.querySelector('.card-text, .product-description, p')?.textContent.toLowerCase() || '';
        
        // Auto-detect category if unknown
        if (itemCategory === 'unknown') {
            itemCategory = detectCategory(cardTitle);
            item.setAttribute('data-category', itemCategory);
        }
        
        // Set data-name if not exists
        if (!itemName) {
            itemName = cardTitle;
            item.setAttribute('data-name', itemName);
        }
        
        // Category filter check
        const passesCategoryFilter = currentFilter === 'all' || itemCategory === currentFilter;
        if (passesCategoryFilter) filteredByCategory++;
        
        // Search filter check
        let passesSearchFilter = true;
        if (searchTerm) {
            const searchContent = `${itemName} ${cardTitle} ${cardDescription}`.toLowerCase();
            
            // Check if product exists in products object and has keywords
            const productKey = findProductKey(cardTitle);
            let keywords = [];
            if (productKey && products[productKey] && products[productKey].keywords) {
                keywords = products[productKey].keywords;
            }
            
            const keywordMatch = keywords.some(keyword => 
                keyword.toLowerCase().includes(searchTerm)
            );
            
            passesSearchFilter = searchContent.includes(searchTerm) || keywordMatch;
        }
        if (passesSearchFilter) filteredBySearch++;
        
        // Final visibility decision
        const shouldShow = passesCategoryFilter && passesSearchFilter;
        
        if (shouldShow) {
            item.style.display = 'block';
            item.classList.remove('d-none');
            // Add highlight animation
            item.classList.add('filter-highlight');
            setTimeout(() => item.classList.remove('filter-highlight'), 600);
            visibleCount++;
        } else {
            item.style.display = 'none';
            item.classList.add('d-none');
        }
    });
    
    console.log(`Results - Visible: ${visibleCount}, Category matches: ${filteredByCategory}, Search matches: ${filteredBySearch}`);
    
    // Update results counter
    updateResultsCounter(visibleCount, productItems.length);
    
    // Show/hide reset button
    updateResetButton();
    
    // Show no products message if needed
    showNoProductsMessage(visibleCount === 0);
    
    isFiltering = false;
}

// Enhanced Find product key function - IMPROVED MATCHING
function findProductKey(title) {
    const titleLower = title.toLowerCase().trim();
    
    // First: Exact name match
    for (const [key, product] of Object.entries(products)) {
        if (product.name.toLowerCase() === titleLower) {
            return key;
        }
    }
    
    // Second: Partial name match
    for (const [key, product] of Object.entries(products)) {
        const productNameLower = product.name.toLowerCase();
        if (productNameLower.includes(titleLower) || titleLower.includes(productNameLower)) {
            return key;
        }
    }
    
    // Third: Keyword matching
    for (const [key, product] of Object.entries(products)) {
        if (product.keywords) {
            const matches = product.keywords.some(keyword => 
                titleLower.includes(keyword.toLowerCase()) || keyword.toLowerCase().includes(titleLower)
            );
            if (matches) return key;
        }
    }
    
    // Fourth: Key-based matching (fallback)
    for (const [key, product] of Object.entries(products)) {
        const keyWords = key.replace(/-/g, ' ').toLowerCase();
        if (titleLower.includes(keyWords) || keyWords.includes(titleLower)) {
            return key;
        }
    }
    
    console.log('No product key found for:', title);
    return null;
}

// Enhanced category detection - IMPROVED ACCURACY
function detectCategory(title) {
    const titleLower = title.toLowerCase();
    
    // Specific patterns for better detection
    if (titleLower.includes('shirt') && !titleLower.includes('t-shirt')) return 'uniforms';
    if (titleLower.includes('t-shirt') || titleLower.includes('tshirt')) return 'tshirts';
    if (titleLower.includes('pant') || titleLower.includes('trouser')) return 'uniforms';
    if (titleLower.includes('skirt')) return 'uniforms';
    if (titleLower.includes('tunic')) return 'uniforms';
    if (titleLower.includes('nicker')) return 'uniforms';
    
    // Sports and trackwear
    if (titleLower.includes('tracksuit') || titleLower.includes('track suit')) return 'sportswear';
    if (titleLower.includes('sports') && (titleLower.includes('tracksuit') || titleLower.includes('wear'))) return 'sportswear';
    if (titleLower.includes('judo') || titleLower.includes('karate')) return 'sportswear';
    if (titleLower.includes('jersey')) return 'sportswear';
    
    // Specific categories
    if (titleLower.includes('lab coat') || titleLower.includes('laboratory')) return 'labCoats';
    if (titleLower.includes('blazer')) return 'blazers';
    if (titleLower.includes('sweater') || titleLower.includes('pullover')) return 'sweaters';
    if (titleLower.includes('jacket') || titleLower.includes('hoodie')) return 'jackets';
    if (titleLower.includes('coat') && !titleLower.includes('lab')) return 'coats';
    
    // Accessories
    if (titleLower.includes('tie')) return 'accessories';
    if (titleLower.includes('belt')) return 'accessories';
    if (titleLower.includes('sock')) return 'accessories';
    
    // Lowers
    if (titleLower.includes('lower') || titleLower.includes('track pant')) return 'lowers';
    
    return 'uniforms'; // Default fallback
}

// Update results counter
function updateResultsCounter(visibleCount, totalCount) {
    const resultsCounter = document.getElementById('resultsCount');
    if (!resultsCounter) return;
    
    let message = '';
    
    if (currentFilter === 'all' && !searchTerm) {
        message = `<i class="fas fa-info-circle me-1"></i>Showing all ${totalCount} products`;
    } else if (searchTerm && currentFilter !== 'all') {
        message = `<i class="fas fa-search me-1"></i>Found ${visibleCount} products matching "${searchTerm}" in "${getCategoryDisplayName(currentFilter)}"`;
    } else if (searchTerm) {
        message = `<i class="fas fa-search me-1"></i>Found ${visibleCount} products matching "${searchTerm}"`;
    } else {
        message = `<i class="fas fa-filter me-1"></i>Showing ${visibleCount} products in "${getCategoryDisplayName(currentFilter)}"`;
    }
    
    resultsCounter.innerHTML = message;
}

// Get category display name - UPDATED CATEGORIES
function getCategoryDisplayName(category) {
    const categoryNames = {
        'all': 'All Products',
        'uniforms': 'School Uniforms',
        'tshirts': 'T-Shirts',
        'lowers': 'Track Lowers',
        'labCoats': 'Lab Coats',
        'coats': 'Coats',
        'sportswear': 'Sports Wear',
        'blazers': 'Blazers',
        'sweaters': 'Sweaters',
        'jackets': 'Jackets',
        'accessories': 'Accessories'
    };
    
    return categoryNames[category] || category;
}

// Update reset button visibility
function updateResetButton() {
    const resetBtn = document.getElementById('resetFilters');
    if (!resetBtn) return;
    
    if (currentFilter !== 'all' || searchTerm) {
        resetBtn.style.display = 'inline-block';
        resetBtn.onclick = resetAllFilters;
    } else {
        resetBtn.style.display = 'none';
    }
}

// Reset all filters
function resetAllFilters() {
    console.log('Resetting all filters');
    
    // Reset search
    const searchInput = document.getElementById('productSearch');
    if (searchInput) {
        searchInput.value = '';
    }
    searchTerm = '';
    
    // Reset category
    const categoryDropdown = document.getElementById('categoryDropdown');
    if (categoryDropdown) {
        categoryDropdown.value = 'all';
    }
    currentFilter = 'all';
    
    // Update UI and apply filters
    updateFilterButtons('all');
    applyAllFilters();
}

// Update filter button states
function updateFilterButtons(activeFilter) {
    const filterButtons = document.querySelectorAll('.filter-buttons .btn, [data-filter]');
    
    filterButtons.forEach(btn => {
        const btnFilter = btn.getAttribute('data-filter') || 'all';
        
        if (btnFilter === activeFilter) {
            btn.classList.remove('btn-outline-primary');
            btn.classList.add('active', 'btn-primary');
        } else {
            btn.classList.remove('active', 'btn-primary');
            btn.classList.add('btn-outline-primary');
        }
    });
}

// Filter products function - Main filtering logic (updated for compatibility)
function filterProducts(category) {
    console.log('Quick filter clicked:', category);
    
    // Update dropdown to match
    const categoryDropdown = document.getElementById('categoryDropdown');
    if (categoryDropdown) {
        categoryDropdown.value = category;
    }
    
    currentFilter = category;
    updateFilterButtons(category);
    applyAllFilters();
}

// Show no products message
function showNoProductsMessage(show) {
    const existingMessage = document.getElementById('noProductsMessage');
    
    if (existingMessage) {
        existingMessage.remove();
    }
    
    if (show) {
        const container = document.querySelector('.products-grid .container .row') || 
                          document.querySelector('.products-grid') ||
                          document.querySelector('.row') ||
                          document.querySelector('.container');
        if (container) {
            const message = document.createElement('div');
            message.id = 'noProductsMessage';
            message.className = 'col-12 text-center py-5 my-5';
            
            let messageContent = '<div class="alert alert-warning"><i class="fas fa-search fa-2x mb-3"></i><h4>No Products Found</h4>';
            
            if (searchTerm && currentFilter !== 'all') {
                messageContent += `<p>No products found matching "<strong>${searchTerm}</strong>" in category "<strong>${getCategoryDisplayName(currentFilter)}</strong>"</p>`;
            } else if (searchTerm) {
                messageContent += `<p>No products found matching "<strong>${searchTerm}</strong>"</p>`;
            } else if (currentFilter !== 'all') {
                messageContent += `<p>No products found in category "<strong>${getCategoryDisplayName(currentFilter)}</strong>"</p>`;
            } else {
                messageContent += '<p>No products match your current filters</p>';
            }
            
            messageContent += `<div class="mt-3">
                <button class="btn btn-primary me-2" onclick="resetAllFilters()">
                    <i class="fas fa-refresh me-2"></i>Reset All Filters
                </button>
                <button class="btn btn-outline-primary" onclick="filterProducts('all')">
                    <i class="fas fa-list me-2"></i>Show All Products
                </button>
            </div></div>`;
            
            message.innerHTML = messageContent;
            container.appendChild(message);
        }
    }
}

// Initialize filters
function initializeFilters() {
    const filterButtons = document.querySelectorAll('.filter-buttons .btn, [data-filter]');
    
    console.log('Found filter buttons:', filterButtons.length);
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            let filter = this.getAttribute('data-filter') || 'all';
            console.log('Filter button clicked:', filter);
            
            filterProducts(filter);
        });
    });
    
    // Show all products initially
    applyAllFilters();
}

// Open product inquiry modal - ENHANCED ERROR HANDLING
function openProductInquiry(productId) {
    console.log('Opening inquiry for product:', productId);
    
    // Try to find product with multiple methods
    let product = products[productId];
    
    // If not found by direct ID, try to find by name matching
    if (!product) {
        const clickedCard = event?.target?.closest('.product-item, .product-card, .card');
        if (clickedCard) {
            const cardTitle = clickedCard.querySelector('.card-title, h5, h4, .product-name')?.textContent || '';
            const foundKey = findProductKey(cardTitle);
            if (foundKey) {
                product = products[foundKey];
                productId = foundKey;
            }
        }
    }
    
    // If still not found, create a generic product object
    if (!product) {
        console.warn('Product not found, creating generic product for:', productId);
        const clickedCard = event?.target?.closest('.product-item, .product-card, .card');
        const cardTitle = clickedCard?.querySelector('.card-title, h5, h4, .product-name')?.textContent || 'Unknown Product';
        const cardImage = clickedCard?.querySelector('.card-img-top, img')?.src || 'https://via.placeholder.com/300x300?text=Product';
        const cardDescription = clickedCard?.querySelector('.card-text, .product-description, p')?.textContent || 'Product details not available.';
        
        product = {
            name: cardTitle,
            image: cardImage,
            description: cardDescription,
            minOrder: 100,
            category: 'uniforms',
            keywords: ['product', 'school', 'uniform']
        };
    }
    
    try {
        // Get the actual image from the clicked product card
        const clickedCard = event?.target?.closest('.product-item, .product-card, .card');
        let actualImageSrc = product.image; // fallback to products object image
        
        if (clickedCard) {
            const cardImage = clickedCard.querySelector('.card-img-top, img');
            if (cardImage && cardImage.src && !cardImage.src.includes('placeholder')) {
                actualImageSrc = cardImage.src;
            }
        }
        
        // Populate modal with product data
        const modalImage = document.getElementById('modalProductImage');
        const modalName = document.getElementById('modalProductName');
        const modalDescription = document.getElementById('modalProductDescription');
        const modalMinOrder = document.getElementById('modalMinOrder');
        const productNameInput = document.getElementById('productName');
        const quantityInput = document.getElementById('quantity');
        
        if (modalImage) modalImage.src = actualImageSrc;
        if (modalName) modalName.textContent = product.name;
        if (modalDescription) modalDescription.textContent = product.description;
        if (modalMinOrder) modalMinOrder.textContent = `${product.minOrder} pieces`;
        if (productNameInput) productNameInput.value = product.name;
        
        if (quantityInput) {
            quantityInput.min = product.minOrder;
            quantityInput.placeholder = `Minimum ${product.minOrder} pieces`;
            quantityInput.value = product.minOrder;
        }
        
        // Set current date as minimum delivery date (7 days from now)
        const deliveryDateInput = document.getElementById('deliveryDate');
        if (deliveryDateInput) {
            const today = new Date();
            const minDate = new Date(today.getTime() + (7 * 24 * 60 * 60 * 1000));
            deliveryDateInput.min = minDate.toISOString().split('T')[0];
        }
        
        // Show modal
        const modalElement = document.getElementById('productInquiryModal');
        if (modalElement && typeof bootstrap !== 'undefined') {
            const modal = new bootstrap.Modal(modalElement);
            modal.show();
        }
        
        // Store current product ID
        window.currentProductId = productId;
        
    } catch (error) {
        console.error('Error opening product inquiry modal:', error);
        showErrorMessage('Unable to open inquiry form. Please try again.');
    }
}

// Setup inquiry form
function setupInquiryForm() {
    const form = document.getElementById('productInquiryForm');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        submitInquiryForm();
    });
}

// Submit inquiry form
function submitInquiryForm() {
    const form = document.getElementById('productInquiryForm');
    if (!form) return;
    
    // Validate form
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }
    
    // Get form data
    const inquiryData = {
        productName: getElementValue('productName'),
        quantity: getElementValue('quantity'),
        sizes: getSelectedOptions('sizes'),
        customBranding: getElementValue('customBranding'),
        organizationName: getElementValue('organizationName'),
        contactPerson: getElementValue('contactPerson'),
        phoneNumber: getElementValue('phoneNumber'),
        emailAddress: getElementValue('emailAddress'),
        deliveryAddress: getElementValue('deliveryAddress'),
        deliveryDate: getElementValue('deliveryDate'),
        budgetRange: getElementValue('budgetRange'),
        additionalRequirements: getElementValue('additionalRequirements'),
        timestamp: new Date().toISOString()
    };
    
    // Show loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) {
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Sending...';
        submitBtn.disabled = true;
        
        // Simulate form submission
        setTimeout(() => {
            // Reset button
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            
            // Show success message
            showSuccessMessage('Inquiry sent successfully! We will contact you within 24 hours.');
            
            // Close modal
            const modalElement = document.getElementById('productInquiryModal');
            if (modalElement && typeof bootstrap !== 'undefined') {
                const modal = bootstrap.Modal.getInstance(modalElement);
                if (modal) modal.hide();
            }
            
            // Reset form
            form.reset();
            
            // Log inquiry data
            console.log('Inquiry Data:', inquiryData);
            
        }, 2000);
    }
}

// Helper function to get element value safely
function getElementValue(id) {
    const element = document.getElementById(id);
    return element ? element.value : '';
}

// Helper function to get selected options
function getSelectedOptions(id) {
    const select = document.getElementById(id);
    if (!select) return [];
    return Array.from(select.selectedOptions).map(option => option.value);
}

// Send WhatsApp inquiry
function sendWhatsAppInquiry() {
    const productName = getElementValue('productName');
    const quantity = getElementValue('quantity');
    const organizationName = getElementValue('organizationName');
    const contactPerson = getElementValue('contactPerson');
    
    if (!productName || !quantity) {
        showErrorMessage('Please fill in product name and quantity before sending WhatsApp message.');
        return;
    }
    
    const message = `Hi! I'm interested in wholesale inquiry:

📦 Product: ${productName}
📊 Quantity: ${quantity} pieces
🏢 Organization: ${organizationName || 'Not specified'}
👤 Contact Person: ${contactPerson || 'Not specified'}

Please send me more details and pricing.

Best regards`;
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/919958380269?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
}

// Real-time form validation
function setupRealTimeValidation() {
    const requiredFields = document.querySelectorAll('input[required], select[required], textarea[required]');
    
    requiredFields.forEach(field => {
        field.addEventListener('blur', function() {
            validateField(this);
        });
        
        field.addEventListener('input', function() {
            if (this.classList.contains('is-invalid')) {
                validateField(this);
            }
        });
    });
    
    // Phone number formatting
    const phoneInput = document.getElementById('phoneNumber');
    if (phoneInput) {
        phoneInput.addEventListener('input', function() {
            formatPhoneNumber(this);
            validateField(this);
        });
    }
    
    // Email validation
    const emailInput = document.getElementById('emailAddress');
    if (emailInput) {
        emailInput.addEventListener('input', function() {
            validateEmail(this);
        });
    }
}

// Validate individual field
function validateField(field) {
    const isValid = field.checkValidity();
    
    if (isValid) {
        field.classList.remove('is-invalid');
        field.classList.add('is-valid');
    } else {
        field.classList.remove('is-valid');
        field.classList.add('is-invalid');
    }
    
    return isValid;
}

// Validate email field
function validateEmail(field) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const isValid = emailRegex.test(field.value);
    
    if (isValid || field.value === '') {
        field.classList.remove('is-invalid');
        if (field.value !== '') {
            field.classList.add('is-valid');
        }
    } else {
        field.classList.remove('is-valid');
        field.classList.add('is-invalid');
    }
    
    return isValid;
}

// Phone number formatting
function formatPhoneNumber(input) {
    let value = input.value.replace(/\D/g, '');
    
    // Limit to 10 digits for Indian phone numbers
    if (value.length > 10) {
        value = value.substring(0, 10);
    }
    
    input.value = value;
}

// Add product card hover effects
function addProductCardEffects() {
    const productCards = document.querySelectorAll('.product-card, .card');
    
    productCards.forEach(card => {
        // Set initial state
        card.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
        
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '';
        });
    });
}

// Show success message
function showSuccessMessage(message) {
    showToastMessage(message, 'success');
}

// Show error message
function showErrorMessage(message) {
    showToastMessage(message, 'error');
}

// Show toast message
function showToastMessage(message, type = 'success') {
    // Remove existing toasts
    const existingToasts = document.querySelectorAll('.toast-notification');
    existingToasts.forEach(toast => toast.remove());
    
    // Create toast notification
    const toast = document.createElement('div');
    toast.className = `toast-notification toast-${type}`;
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#28a745' : '#dc3545'};
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 9999;
        opacity: 0;
        transform: translateX(100%);
        transition: all 0.3s ease;
        max-width: 400px;
    `;
    
    toast.innerHTML = `
        <div style="display: flex; align-items: center; justify-content: space-between;">
            <div style="display: flex; align-items: center;">
                <i class="${type === 'success' ? 'fas fa-check-circle' : 'fas fa-exclamation-circle'}" style="margin-right: 10px;"></i>
                <span>${message}</span>
            </div>
            <button onclick="this.parentElement.parentElement.remove()" style="background: none; border: none; color: white; font-size: 18px; cursor: pointer; margin-left: 10px;">&times;</button>
        </div>
    `;
    
    // Add to body
    document.body.appendChild(toast);
    
    // Show toast with animation
    setTimeout(() => {
        toast.style.opacity = '1';
        toast.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto-remove toast after 5 seconds
    setTimeout(() => {
        if (toast.parentNode) {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (toast.parentNode) {
                    toast.remove();
                }
            }, 300);
        }
    }, 5000);
}

// Global error handler
window.addEventListener('error', function(event) {
    console.error('JavaScript Error:', event.error);
});

// Make functions globally available
window.filterProducts = filterProducts;
window.openProductInquiry = openProductInquiry;
window.sendWhatsAppInquiry = sendWhatsAppInquiry;
window.resetAllFilters = resetAllFilters;