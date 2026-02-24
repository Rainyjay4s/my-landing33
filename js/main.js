// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', function() {
    // Initialize AOS (Animate On Scroll)
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true,
        offset: 100
    });
    
    // Initialize components
    initNavigation();
    initScrollEffects();
    initReferences();
    initReviews();
    initContactForm();
    initReviewForm();
});

// ==================== NAVIGATION ====================
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Toggle mobile menu
    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        const icon = navToggle.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
    });
    
    // Close mobile menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            const icon = navToggle.querySelector('i');
            icon.classList.add('fa-bars');
            icon.classList.remove('fa-times');
        });
    });
    
    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
        } else {
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }
    });
    
    // Active nav link on scroll
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', function() {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });
}

// ==================== SCROLL EFFECTS ====================
function initScrollEffects() {
    const scrollTop = document.getElementById('scrollTop');
    
    // Show/hide scroll to top button
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            scrollTop.classList.add('visible');
        } else {
            scrollTop.classList.remove('visible');
        }
    });
    
    // Scroll to top on click
    scrollTop.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ==================== REFERENCES SECTION ====================
async function initReferences() {
    const referencesGrid = document.getElementById('referencesGrid');
    
    try {
        const response = await fetch('tables/references?limit=100&sort=-created_at');
        const result = await response.json();
        
        if (result.data && result.data.length > 0) {
            referencesGrid.innerHTML = '';
            result.data.forEach(reference => {
                const card = createReferenceCard(reference);
                referencesGrid.appendChild(card);
            });
        } else {
            referencesGrid.innerHTML = '<p class="loading">등록된 레퍼런스가 없습니다.</p>';
        }
    } catch (error) {
        console.error('Error loading references:', error);
        referencesGrid.innerHTML = '<p class="loading">레퍼런스를 불러올 수 없습니다.</p>';
    }
}

function createReferenceCard(reference) {
    const card = document.createElement('div');
    card.className = 'reference-card';
    card.setAttribute('data-aos', 'fade-up');
    
    // Parse tech stack array
    let techStack = [];
    try {
        techStack = typeof reference.tech_stack === 'string' 
            ? JSON.parse(reference.tech_stack) 
            : (Array.isArray(reference.tech_stack) ? reference.tech_stack : []);
    } catch (e) {
        techStack = [];
    }
    
    card.innerHTML = `
        <div class="reference-thumbnail">
            <img src="${reference.thumbnail || 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=400&fit=crop'}" 
                 alt="${reference.title}"
                 onerror="this.src='https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=400&fit=crop'">
        </div>
        <div class="reference-content">
            <h3>${reference.title}</h3>
            <div class="reference-meta">
                <span><i class="fas fa-building"></i> ${reference.organization}</span>
                <span><i class="fas fa-calendar"></i> ${reference.period}</span>
            </div>
            <p class="reference-description">${reference.description}</p>
            <div class="reference-tags">
                ${techStack.map(tech => `<span>${tech}</span>`).join('')}
            </div>
            <div class="reference-stats">
                <div class="stat">
                    <div class="stat-value">${reference.student_count || 0}</div>
                    <div class="stat-label">수강생</div>
                </div>
                <div class="stat">
                    <div class="stat-value">${reference.satisfaction_rate || 0}/5.0</div>
                    <div class="stat-label">만족도</div>
                </div>
            </div>
        </div>
    `;
    
    return card;
}

// ==================== REVIEWS SECTION ====================
async function initReviews() {
    const reviewsGrid = document.getElementById('reviewsGrid');
    
    try {
        const response = await fetch('tables/reviews?limit=100&sort=-created_at');
        const result = await response.json();
        
        if (result.data && result.data.length > 0) {
            reviewsGrid.innerHTML = '';
            result.data.forEach(review => {
                const card = createReviewCard(review);
                reviewsGrid.appendChild(card);
            });
        } else {
            reviewsGrid.innerHTML = '<p class="loading">등록된 리뷰가 없습니다.</p>';
        }
    } catch (error) {
        console.error('Error loading reviews:', error);
        reviewsGrid.innerHTML = '<p class="loading">리뷰를 불러올 수 없습니다.</p>';
    }
}

function createReviewCard(review) {
    const card = document.createElement('div');
    card.className = 'review-card';
    card.setAttribute('data-aos', 'fade-up');
    
    const rating = review.rating || 5;
    const ratingStars = generateStars(rating);
    
    // Generate avatar if not provided
    const avatarUrl = review.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(review.author)}&background=4F46E5&color=fff`;
    
    card.innerHTML = `
        <div class="review-header">
            <div class="review-avatar">
                <img src="${avatarUrl}" alt="${review.author}">
            </div>
            <div class="review-info">
                <h4>${review.author}</h4>
                <div class="review-meta">${review.company || '일반 수강생'}</div>
                <div class="review-rating">${ratingStars}</div>
            </div>
        </div>
        <p class="review-content">${review.content}</p>
        <div class="review-course">
            <i class="fas fa-book"></i> ${review.course}
        </div>
    `;
    
    return card;
}

function generateStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
            stars += '<i class="fas fa-star"></i>';
        } else {
            stars += '<i class="far fa-star"></i>';
        }
    }
    return stars;
}

// ==================== REVIEW FORM ====================
function initReviewForm() {
    const reviewForm = document.getElementById('reviewForm');
    const ratingInput = document.getElementById('ratingInput');
    const ratingStars = ratingInput.querySelectorAll('i');
    const ratingValue = document.getElementById('reviewRating');
    
    // Rating stars interaction
    let currentRating = 5;
    
    ratingStars.forEach((star, index) => {
        // Hover effect
        star.addEventListener('mouseenter', function() {
            updateStarDisplay(index + 1);
        });
        
        // Click to set rating
        star.addEventListener('click', function() {
            currentRating = index + 1;
            ratingValue.value = currentRating;
        });
    });
    
    // Reset on mouse leave
    ratingInput.addEventListener('mouseleave', function() {
        updateStarDisplay(currentRating);
    });
    
    function updateStarDisplay(rating) {
        ratingStars.forEach((star, index) => {
            if (index < rating) {
                star.classList.remove('far');
                star.classList.add('fas', 'active');
            } else {
                star.classList.remove('fas', 'active');
                star.classList.add('far');
            }
        });
    }
    
    // Initialize with 5 stars
    updateStarDisplay(5);
    
    // Form submission
    reviewForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const formData = {
            author: document.getElementById('reviewAuthor').value,
            company: document.getElementById('reviewCompany').value,
            course: document.getElementById('reviewCourse').value,
            rating: parseInt(ratingValue.value),
            content: document.getElementById('reviewContent').value,
            avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(document.getElementById('reviewAuthor').value)}&background=4F46E5&color=fff`,
            created_at: new Date().toISOString()
        };
        
        try {
            const response = await fetch('tables/reviews', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });
            
            if (response.ok) {
                showNotification('리뷰가 성공적으로 등록되었습니다!', 'success');
                reviewForm.reset();
                updateStarDisplay(5);
                ratingValue.value = 5;
                currentRating = 5;
                
                // Reload reviews
                setTimeout(() => {
                    initReviews();
                }, 1000);
            } else {
                throw new Error('Failed to submit review');
            }
        } catch (error) {
            console.error('Error submitting review:', error);
            showNotification('리뷰 등록에 실패했습니다. 다시 시도해주세요.', 'error');
        }
    });
}

// ==================== CONTACT FORM ====================
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const formData = {
            name: document.getElementById('contactName').value,
            email: document.getElementById('contactEmail').value,
            phone: document.getElementById('contactPhone').value,
            subject: document.getElementById('contactSubject').value,
            message: document.getElementById('contactMessage').value,
            status: '미처리',
            created_at: new Date().toISOString()
        };
        
        try {
            const response = await fetch('tables/inquiries', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });
            
            if (response.ok) {
                showNotification('문의가 성공적으로 접수되었습니다! 빠른 시일 내에 답변드리겠습니다.', 'success');
                contactForm.reset();
            } else {
                throw new Error('Failed to submit inquiry');
            }
        } catch (error) {
            console.error('Error submitting inquiry:', error);
            showNotification('문의 접수에 실패했습니다. 다시 시도해주세요.', 'error');
        }
    });
}

// ==================== NOTIFICATION SYSTEM ====================
function showNotification(message, type = 'success') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 30px;
        background: ${type === 'success' ? '#10B981' : '#EF4444'};
        color: white;
        padding: 20px 30px;
        border-radius: 10px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease;
        min-width: 300px;
    `;
    
    // Add animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
        .notification-content {
            display: flex;
            align-items: center;
            gap: 15px;
        }
        .notification-content i {
            font-size: 1.5rem;
        }
    `;
    document.head.appendChild(style);
    
    // Add to DOM
    document.body.appendChild(notification);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 5000);
}

// ==================== UTILITY FUNCTIONS ====================

// Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}.${month}.${day}`;
}

// Debounce function
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ==================== ERROR HANDLING ====================
window.addEventListener('error', function(e) {
    console.error('Global error:', e.error);
});

window.addEventListener('unhandledrejection', function(e) {
    console.error('Unhandled promise rejection:', e.reason);
});
