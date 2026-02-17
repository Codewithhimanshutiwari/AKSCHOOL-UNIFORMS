// Gallery JavaScript - gallery-script.js

document.addEventListener('DOMContentLoaded', function() {
    initGalleryFilter();
    initLoadMore();
    initLightbox();
    initScrollAnimations();
});

// Gallery Filter Functionality
function initGalleryFilter() {
    const filterButtons = document.querySelectorAll('.btn-filter');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Add animation class
            this.classList.add('filter-animation');
            setTimeout(() => {
                this.classList.remove('filter-animation');
            }, 300);
            
            // Filter gallery items
            filterGalleryItems(filter, galleryItems);
            
            // Update gallery stats
            updateGalleryStats(filter, galleryItems);
        });
    });
}

function filterGalleryItems(filter, items) {
    let delay = 0;
    
    items.forEach((item, index) => {
        const category = item.getAttribute('data-category');
        const shouldShow = filter === 'all' || category === filter;
        
        if (shouldShow) {
            setTimeout(() => {
                item.classList.remove('hide');
                item.style.display = 'block';
                item.classList.add('fade-in');
            }, delay);
            delay += 50;
        } else {
            item.classList.add('hide');
            setTimeout(() => {
                if (item.classList.contains('hide')) {
                    item.style.display = 'none';
                }
            }, 500);
        }
    });
}

function updateGalleryStats(filter, items) {
    const visibleItems = Array.from(items).filter(item => {
        const category = item.getAttribute('data-category');
        return filter === 'all' || category === filter;
    });
    
    console.log(`Showing ${visibleItems.length} items for filter: ${filter}`);
}

// Load More Functionality
function initLoadMore() {
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    const galleryContainer = document.getElementById('galleryContainer');
    let isLoading = false;
    
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            if (isLoading) return;
            
            isLoading = true;
            this.innerHTML = '<div class="loading-spinner me-2"></div>Loading...';
            this.disabled = true;
            
            // Simulate loading more items
            setTimeout(() => {
                loadMoreGalleryItems();
                this.innerHTML = '<i class="fas fa-plus me-2"></i>Load More';
                this.disabled = false;
                isLoading = false;
            }, 1500);
        });
    }
}

function loadMoreGalleryItems() {
    const galleryContainer = document.getElementById('galleryContainer');
    const newItems = [
        {
            category: 'school-uniforms',
            image: 'https://via.placeholder.com/300x300?text=New+Uniform+1',
            title: 'New School Uniform',
            description: 'Latest design'
        },
        {
            category: 'sports-wear',
            image: 'https://via.placeholder.com/300x300?text=New+Sports+1',
            title: 'New Sports Wear',
            description: 'Athletic design'
        },
        {
            category: 'custom-tshirts',
            image: 'https://via.placeholder.com/300x300?text=New+Custom+1',
            title: 'New Custom T-Shirt',
            description: 'Premium quality'
        },
        {
            category: 'manufacturing',
            image: 'https://via.placeholder.com/300x300?text=New+Factory+1',
            title: 'New Machinery',
            description: 'Advanced equipment'
        }
    ];
    
    newItems.forEach((item, index) => {
        const galleryItem = createGalleryItem(item);
        galleryContainer.appendChild(galleryItem);
        
        // Add fade-in animation with delay
        setTimeout(() => {
            galleryItem.classList.add('fade-in');
        }, index * 100);
    });
    
    showSuccessMessage('New items loaded successfully!');
}

function createGalleryItem(item) {
    const div = document.createElement('div');
    div.className = 'col-6 col-md-4 col-lg-3 gallery-item';
    div.setAttribute('data-category', item.category);
    
    div.innerHTML = `
        <div class="gallery-card">
            <img src="${item.image}" class="img-fluid" alt="${item.title}">
            <div class="gallery-overlay">
                <div class="gallery-content">
                    <h5>${item.title}</h5>
                    <p>${item.description}</p>
                    <button class="btn btn-light btn-sm" onclick="openLightbox('${item.image}', '${item.title}')">
                        <i class="fas fa-expand-alt"></i> View
                    </button>
                </div>
            </div>
        </div>
    `;
    
    return div;
}

// Lightbox Functionality
function initLightbox() {
    const lightboxModal = new bootstrap.Modal(document.getElementById('lightboxModal'));
    
    // Close lightbox on background click
    document.getElementById('lightboxModal').addEventListener('click', function(e) {
        if (e.target === this) {
            lightboxModal.hide();
        }
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            lightboxModal.hide();
        }
    });
}

function openLightbox(imageSrc, title) {
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxModal = new bootstrap.Modal(document.getElementById('lightboxModal'));
    
    lightboxImage.src = imageSrc;
    lightboxTitle.textContent = title;
    
    // Add loading state
    lightboxImage.style.opacity = '0.5';
    
    lightboxImage.onload = function() {
        this.style.opacity = '1';
    };
    
    lightboxModal.show();
}

// Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);
    
    // Observe gallery items
    document.querySelectorAll('.gallery-item').forEach(item => {
        observer.observe(item);
    });
}

// Search Functionality (if needed)
function initGallerySearch() {
    const searchInput = document.getElementById('gallerySearch');
    
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const galleryItems = document.querySelectorAll('.gallery-item');
            
            galleryItems.forEach(item => {
                const title = item.querySelector('h5').textContent.toLowerCase();
                const description = item.querySelector('p').textContent.toLowerCase();
                
                if (title.includes(searchTerm) || description.includes(searchTerm)) {
                    item.style.display = 'block';
                    item.classList.remove('hide');
                } else {
                    item.classList.add('hide');
                    setTimeout(() => {
                        if (item.classList.contains('hide')) {
                            item.style.display = 'none';
                        }
                    }, 300);
                }
            });
            
            // Show no results message if needed
            checkNoResults();
        });
    }
}

function checkNoResults() {
    const galleryContainer = document.getElementById('galleryContainer');
    const visibleItems = galleryContainer.querySelectorAll('.gallery-item:not(.hide)');
    const noResultsMsg = document.getElementById('noResultsMessage');
    
    if (visibleItems.length === 0) {
        if (!noResultsMsg) {
            const noResults = document.createElement('div');
            noResults.id = 'noResultsMessage';
            noResults.className = 'col-12 no-results';
            noResults.innerHTML = `
                <i class="fas fa-search"></i>
                <h4>No items found</h4>
                <p>Try adjusting your search or filter criteria</p>
            `;
            galleryContainer.appendChild(noResults);
        }
    } else if (noResultsMsg) {
        noResultsMsg.remove();
    }
}

// Gallery Statistics
function showGalleryStats() {
    const categories = ['school-uniforms', 'sports-wear', 'custom-tshirts', 'manufacturing', 'customers'];
    const stats = {};
    
    categories.forEach(category => {
        const items = document.querySelectorAll(`[data-category="${category}"]`);
        stats[category] = items.length;
    });
    
    console.log('Gallery Statistics:', stats);
    return stats;
}

// Lazy Loading for Images
function initLazyLoading() {
    const images = document.querySelectorAll('.gallery-card img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Favorite functionality (if needed)
function toggleFavorite(button, itemId) {
    const icon = button.querySelector('i');
    const isFavorite = button.classList.contains('favorited');
    
    if (isFavorite) {
        button.classList.remove('favorited');
        icon.classList.remove('fas');
        icon.classList.add('far');
        removeFavorite(itemId);
    } else {
        button.classList.add('favorited');
        icon.classList.remove('far');
        icon.classList.add('fas');
        addFavorite(itemId);
    }
}

function addFavorite(itemId) {
    let favorites = JSON.parse(localStorage.getItem('galleryFavorites') || '[]');
    if (!favorites.includes(itemId)) {
        favorites.push(itemId);
        localStorage.setItem('galleryFavorites', JSON.stringify(favorites));
    }
}

function removeFavorite(itemId) {
    let favorites = JSON.parse(localStorage.getItem('galleryFavorites') || '[]');
    favorites = favorites.filter(id => id !== itemId);
    localStorage.setItem('galleryFavorites', JSON.stringify(favorites));
}

// Full Screen Gallery View
function enterFullscreen() {
    const gallerySection = document.querySelector('.gallery-grid');
    if (gallerySection.requestFullscreen) {
        gallerySection.requestFullscreen();
    }
}

// Share Functionality
function shareGalleryItem(title, imageUrl) {
    if (navigator.share) {
        navigator.share({
            title: title,
            text: `Check out this ${title} from A.K. School Uniforms`,
            url: imageUrl
        });
    } else {
        // Fallback - copy to clipboard
        const shareUrl = window.location.href;
        navigator.clipboard.writeText(shareUrl).then(() => {
            showSuccessMessage('Link copied to clipboard!');
        });
    }
}

// Initialize all gallery features
function initAllGalleryFeatures() {
    initGalleryFilter();
    initLoadMore();
    initLightbox();
    initScrollAnimations();
    initLazyLoading();
    showGalleryStats();
}

// Call initialization when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAllGalleryFeatures);
} else {
    initAllGalleryFeatures();
}