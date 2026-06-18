document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================
       1. PREMIUM LOADING SCREEN
       ========================================== */
    window.addEventListener('load', () => {
        const loader = document.getElementById('loader');
        if (loader) {
            setTimeout(() => {
                loader.classList.add('fade-out');
                // Remove from DOM after transition completes to keep DOM clean
                setTimeout(() => {
                    loader.style.display = 'none';
                }, 800);
            }, 1800); // Allow loading animation to play fully
        }
    });

    /* ==========================================
       2. STICKY NAVBAR DYNAMICS
       ========================================== */
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    /* ==========================================
       3. MOBILE NAVIGATION MENU
       ========================================== */
    const menuToggle = document.getElementById('menuToggle');
    const mobileNav = document.getElementById('mobileNav');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');

    if (menuToggle && mobileNav) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            mobileNav.classList.toggle('active');
            // Disable body scroll when mobile menu is active
            document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
        });

        // Close menu when clicking links
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                mobileNav.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    /* ==========================================
       4. SCROLL REVEAL (INTERSECTION OBSERVER)
       ========================================== */
    const revealElements = document.querySelectorAll('.scroll-reveal-up, .scroll-reveal-fade');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Reveal only once
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    /* ==========================================
       5. BESTSELLER SPOTLIGHT SELECTORS
       ========================================== */
    const spotlightMainImg = document.getElementById('spotlightMainImg');
    const spotlightTitle = document.getElementById('spotlightProductTitle');
    const spotlightPrice = document.getElementById('spotlightProductPrice');
    const colorLabel = document.getElementById('selectedColorName');
    const colorBubbles = document.querySelectorAll('.color-bubble');
    const galleryThumbs = document.querySelectorAll('.gallery-thumb');

    // Data maps for variants
    const variantData = {
        gold: {
            title: "VELORA Master Gold",
            price: "$24,500",
            img: "assets/bestseller_gold.png",
            name: "Yellow Gold"
        },
        silver: {
            title: "VELORA Master Silver",
            price: "$19,800",
            img: "assets/bestseller_silver.png",
            name: "Cobalt Silver"
        },
        rose: {
            title: "VELORA Master Rose Gold",
            price: "$26,200",
            img: "assets/bestseller_rose.png",
            name: "Imperial Rose"
        }
    };

    // Color Bubble clicks
    window.selectSpotlightColor = (colorKey, bubbleElement) => {
        colorBubbles.forEach(b => b.classList.remove('active'));
        bubbleElement.classList.add('active');
        
        // Sync gallery thumbs
        galleryThumbs.forEach(thumb => {
            thumb.classList.remove('active');
            if (thumb.getAttribute('onclick').includes(colorKey)) {
                thumb.classList.add('active');
            }
        });

        updateSpotlightProduct(colorKey);
    };

    // Thumbnail clicks
    window.changeSpotlightImage = (colorKey, thumbElement) => {
        galleryThumbs.forEach(t => t.classList.remove('active'));
        thumbElement.classList.add('active');

        // Sync color bubbles
        colorBubbles.forEach(bubble => {
            bubble.classList.remove('active');
            if (bubble.classList.contains(`bubble-${colorKey}`)) {
                bubble.classList.add('active');
            }
        });

        updateSpotlightProduct(colorKey);
    };

    function updateSpotlightProduct(colorKey) {
        const data = variantData[colorKey];
        if (!data || !spotlightMainImg) return;

        // Apply smooth fade transitions
        spotlightMainImg.style.opacity = '0';
        spotlightMainImg.style.transform = 'scale(0.95)';
        
        setTimeout(() => {
            spotlightMainImg.src = data.img;
            spotlightMainImg.alt = data.title;
            if (spotlightTitle) spotlightTitle.textContent = data.title;
            if (spotlightPrice) spotlightPrice.textContent = data.price;
            if (colorLabel) colorLabel.textContent = data.name;
            
            spotlightMainImg.style.opacity = '1';
            spotlightMainImg.style.transform = 'scale(1)';
        }, 300);
    }

    /* ==========================================
       6. TESTIMONIALS CAROUSEL
       ========================================== */
    const track = document.getElementById('testimonialsTrack');
    const prevBtn = document.getElementById('carouselPrevBtn');
    const nextBtn = document.getElementById('carouselNextBtn');
    const dotsContainer = document.getElementById('carouselDots');
    const slides = document.querySelectorAll('.testimonial-card');
    
    let currentSlideIndex = 0;
    let autoSlideInterval;

    if (track && slides.length > 0) {
        // Generate dots if needed
        dotsContainer.innerHTML = '';
        slides.forEach((_, idx) => {
            const dot = document.createElement('span');
            dot.classList.add('dot');
            if (idx === 0) dot.classList.add('active');
            dot.addEventListener('click', () => {
                goToSlide(idx);
                resetAutoSlide();
            });
            dotsContainer.appendChild(dot);
        });

        const dots = dotsContainer.querySelectorAll('.dot');

        function goToSlide(index) {
            currentSlideIndex = index;
            if (currentSlideIndex >= slides.length) currentSlideIndex = 0;
            if (currentSlideIndex < 0) currentSlideIndex = slides.length - 1;
            
            track.style.transform = `translateX(-${currentSlideIndex * 100}%)`;
            
            dots.forEach(d => d.classList.remove('active'));
            dots[currentSlideIndex].classList.add('active');
        }

        prevBtn.addEventListener('click', () => {
            goToSlide(currentSlideIndex - 1);
            resetAutoSlide();
        });

        nextBtn.addEventListener('click', () => {
            goToSlide(currentSlideIndex + 1);
            resetAutoSlide();
        });

        // Auto slide
        function startAutoSlide() {
            autoSlideInterval = setInterval(() => {
                goToSlide(currentSlideIndex + 1);
            }, 6000);
        }

        function resetAutoSlide() {
            clearInterval(autoSlideInterval);
            startAutoSlide();
        }

        startAutoSlide();
    }

    /* ==========================================
       7. INTERACTIVE MATERIALS CARDS
       ========================================== */
    window.toggleMaterialExpand = (cardElement) => {
        const wasExpanded = cardElement.classList.contains('expanded');
        
        // Collapse all others first
        document.querySelectorAll('.material-card').forEach(card => {
            card.classList.remove('expanded');
            const btn = card.querySelector('.material-more-btn');
            if (btn) btn.innerHTML = 'Read Details <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2" fill="none"><polyline points="9 18 15 12 9 6"></polyline></svg>';
        });

        if (!wasExpanded) {
            cardElement.classList.add('expanded');
            const btn = cardElement.querySelector('.material-more-btn');
            if (btn) btn.innerHTML = 'Hide Details <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2" fill="none"><polyline points="15 18 9 12 15 6"></polyline></svg>';
        }
    };

    /* ==========================================
       8. LIMITED EDITION COUNTDOWN TIMER
       ========================================== */
    const countdownTarget = new Date();
    // Always set countdown target to 2 days, 14 hours ahead dynamically so the timer is always active and ticks!
    countdownTarget.setDate(countdownTarget.getDate() + 2);
    countdownTarget.setHours(countdownTarget.getHours() + 14);

    const daysVal = document.getElementById('days');
    const hoursVal = document.getElementById('hours');
    const minutesVal = document.getElementById('minutes');
    const secondsVal = document.getElementById('seconds');

    function updateCountdown() {
        const now = new Date().getTime();
        const difference = countdownTarget - now;

        if (difference < 0) {
            clearInterval(timerInterval);
            if (daysVal) daysVal.textContent = '00';
            if (hoursVal) hoursVal.textContent = '00';
            if (minutesVal) minutesVal.textContent = '00';
            if (secondsVal) secondsVal.textContent = '00';
            return;
        }

        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        if (daysVal) daysVal.textContent = days.toString().padStart(2, '0');
        if (hoursVal) hoursVal.textContent = hours.toString().padStart(2, '0');
        if (minutesVal) minutesVal.textContent = minutes.toString().padStart(2, '0');
        if (secondsVal) secondsVal.textContent = seconds.toString().padStart(2, '0');
    }

    updateCountdown();
    const timerInterval = setInterval(updateCountdown, 1000);

    /* ==========================================
       9. FAQ ACCORDION LOGIC
       ========================================== */
    window.toggleFaq = (faqItemElement) => {
        const wasActive = faqItemElement.classList.contains('active');
        
        // Close all other FAQs
        document.querySelectorAll('.faq-item').forEach(item => {
            item.classList.remove('active');
        });

        if (!wasActive) {
            faqItemElement.classList.add('active');
        }
    };

    /* ==========================================
       10. FORM SUBMISSION MOCKUPS
       ========================================== */
    // Limited Edition Allocation Form
    const resForm = document.getElementById('reservationForm');
    const resSuccess = document.getElementById('reservationSuccess');

    if (resForm && resSuccess) {
        resForm.addEventListener('submit', (e) => {
            e.preventDefault();
            resForm.style.opacity = '0';
            setTimeout(() => {
                resForm.style.display = 'none';
                resSuccess.style.display = 'flex';
                resSuccess.style.opacity = '1';
            }, 300);
        });
    }

    // Newsletter Form
    const newsForm = document.getElementById('newsletterForm');
    const newsSuccess = document.getElementById('newsletterSuccess');

    if (newsForm && newsSuccess) {
        newsForm.addEventListener('submit', (e) => {
            e.preventDefault();
            newsForm.style.opacity = '0';
            setTimeout(() => {
                newsForm.style.display = 'none';
                newsSuccess.style.display = 'block';
                newsSuccess.style.opacity = '1';
            }, 300);
        });
    }

    // Boutique Viewing Booking Form
    const bookForm = document.getElementById('bookingForm');
    const bookSuccess = document.getElementById('bookingSuccess');

    if (bookForm && bookSuccess) {
        bookForm.addEventListener('submit', (e) => {
            e.preventDefault();
            bookForm.style.opacity = '0';
            setTimeout(() => {
                bookForm.style.display = 'none';
                bookSuccess.style.display = 'flex';
                bookSuccess.style.opacity = '1';
            }, 300);
        });
    }

    /* ==========================================
       11. VIDEO SHOWCASE CONTROLLER
       ========================================== */
    const videoOverlay = document.getElementById('videoOverlay');
    const playBtn = document.getElementById('playBtn');
    const promoVideo = document.getElementById('promoVideo');

    if (videoOverlay && promoVideo) {
        videoOverlay.addEventListener('click', () => {
            // In a real site, set source if using mock. We can load a premium watch clip:
            // e.g. promoVideo.src = "https://assets.mixkit.co/videos/preview/mixkit-mechanical-watch-gears-close-up-34509-large.mp4";
            // For stability, we'll try to set a premium placeholder stock video from a reliable CDN
            promoVideo.src = "https://assets.mixkit.co/videos/preview/mixkit-hands-of-a-luxury-gold-watch-ticking-40280-large.mp4";
            promoVideo.load();
            promoVideo.play();
            
            videoOverlay.style.opacity = '0';
            setTimeout(() => {
                videoOverlay.style.display = 'none';
            }, 500);
        });
    }

    /* ==========================================
       12. MOCK SHOPPING CART & QUICK VIEW
       ========================================== */
    let cart = [];
    const cartBadge = document.getElementById('cartBadge');
    const cartDrawer = document.getElementById('cartDrawer');
    const cartToggle = document.getElementById('cartToggle');
    const cartCloseBtn = document.getElementById('cartCloseBtn');
    const cartShopBtn = document.getElementById('cartShopBtn');
    const cartEmptyState = document.getElementById('cartEmptyState');
    const cartItemsList = document.getElementById('cartItemsList');
    const cartFooter = document.getElementById('cartFooter');
    const cartSubtotal = document.getElementById('cartSubtotal');

    // Drawer Open/Close toggle
    if (cartToggle && cartCloseBtn && cartDrawer) {
        cartToggle.addEventListener('click', () => {
            cartDrawer.classList.add('active');
        });

        cartCloseBtn.addEventListener('click', () => {
            cartDrawer.classList.remove('active');
        });

        if (cartShopBtn) {
            cartShopBtn.addEventListener('click', () => {
                cartDrawer.classList.remove('active');
                window.location.hash = '#collections';
            });
        }

        // Close when clicking overlay outside drawer
        cartDrawer.addEventListener('click', (e) => {
            if (e.target === cartDrawer) {
                cartDrawer.classList.remove('active');
            }
        });
    }

    // Add product to cart helper
    function addToCart(product) {
        const existingItem = cart.find(item => item.id === product.id);
        
        if (existingItem) {
            existingItem.qty += 1;
        } else {
            cart.push({ ...product, qty: 1 });
        }

        updateCartUI();
        
        // Automatically open cart drawer to show action feedback
        setTimeout(() => {
            cartDrawer.classList.add('active');
        }, 200);
    }

    // Update Cart UI
    function updateCartUI() {
        // Update badge
        const totalQty = cart.reduce((total, item) => total + item.qty, 0);
        cartBadge.textContent = totalQty;

        if (cart.length === 0) {
            cartEmptyState.style.display = 'flex';
            cartItemsList.style.display = 'none';
            cartFooter.style.display = 'none';
        } else {
            cartEmptyState.style.display = 'none';
            cartItemsList.style.display = 'flex';
            cartFooter.style.display = 'block';

            // Clear list
            cartItemsList.innerHTML = '';
            
            // Populate list
            cart.forEach(item => {
                const itemEl = document.createElement('div');
                itemEl.classList.add('cart-item');
                itemEl.innerHTML = `
                    <div class="cart-item-img-wrapper">
                        <img src="${item.img}" alt="${item.name}" class="cart-item-img">
                    </div>
                    <div class="cart-item-info">
                        <h4 class="cart-item-title">${item.name}</h4>
                        <span class="cart-item-price">$${item.price.toLocaleString()}</span>
                        <div class="cart-item-qty-controls">
                            <button class="qty-btn" onclick="adjustQty('${item.id}', -1)">-</button>
                            <span class="qty-val">${item.qty}</span>
                            <button class="qty-btn" onclick="adjustQty('${item.id}', 1)">+</button>
                        </div>
                    </div>
                    <button class="cart-item-remove-btn" onclick="removeFromCart('${item.id}')" aria-label="Remove item">
                        <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="1.5" fill="none"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                    </button>
                `;
                cartItemsList.appendChild(itemEl);
            });

            // Calculate Subtotal
            const subtotal = cart.reduce((total, item) => total + (item.price * item.qty), 0);
            cartSubtotal.textContent = `$${subtotal.toLocaleString()}`;
        }
    }

    // Expose adjustment functions to window scope
    window.adjustQty = (itemId, amount) => {
        const item = cart.find(item => item.id === itemId);
        if (item) {
            item.qty += amount;
            if (item.qty <= 0) {
                cart = cart.filter(item => item.id !== itemId);
            }
            updateCartUI();
        }
    };

    window.removeFromCart = (itemId) => {
        cart = cart.filter(item => item.id !== itemId);
        updateCartUI();
    };

    // Add to cart click bindings on grid
    const cards = document.querySelectorAll('.product-card');
    cards.forEach(card => {
        const addToCartBtn = card.querySelector('.add-to-cart-btn-small');
        if (addToCartBtn) {
            addToCartBtn.addEventListener('click', (e) => {
                e.stopPropagation(); // Prevent card quick-view trigger
                const id = card.dataset.id;
                const name = card.dataset.name;
                const price = parseFloat(card.dataset.price);
                const img = card.dataset.img;
                
                addToCart({ id, name, price, img });
            });
        }
    });

    // Add spotlight bestseller to cart
    const addSpotlightBtn = document.getElementById('addSpotlightToCart');
    if (addSpotlightBtn) {
        addSpotlightBtn.addEventListener('click', () => {
            // Find active bubble color key
            let activeColor = 'gold';
            colorBubbles.forEach(bubble => {
                if (bubble.classList.contains('active')) {
                    if (bubble.classList.contains('bubble-silver')) activeColor = 'silver';
                    if (bubble.classList.contains('bubble-rose')) activeColor = 'rose';
                }
            });

            const data = variantData[activeColor];
            const price = parseFloat(data.price.replace(/[$,]/g, ''));
            addToCart({
                id: `bestseller-${activeColor}`,
                name: data.title,
                price: price,
                img: data.img
            });
        });
    }

    /* ==========================================
       13. QUICK VIEW MODAL
       ========================================== */
    const quickViewModal = document.getElementById('quickViewModal');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const modalImg = document.getElementById('modalImg');
    const modalName = document.getElementById('modalName');
    const modalPrice = document.getElementById('modalPrice');
    const modalDesc = document.getElementById('modalDesc');
    const modalAddToCartBtn = document.getElementById('modalAddToCartBtn');
    
    let activeQuickViewProduct = null;

    if (quickViewModal && modalCloseBtn) {
        // Open modal
        cards.forEach(card => {
            const quickBtn = card.querySelector('.quick-view-btn');
            const triggerOpen = () => {
                const id = card.dataset.id;
                const name = card.dataset.name;
                const price = parseFloat(card.dataset.price);
                const img = card.dataset.img;
                const desc = card.dataset.desc;
                
                activeQuickViewProduct = { id, name, price, img };

                if (modalImg) modalImg.src = img;
                if (modalName) modalName.textContent = name;
                if (modalPrice) modalPrice.textContent = `$${price.toLocaleString()}`;
                if (modalDesc) modalDesc.textContent = desc;
                
                quickViewModal.classList.add('active');
                document.body.style.overflow = 'hidden';
            };

            if (quickBtn) {
                quickBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    triggerOpen();
                });
            }
            
            // Clicking card wrapper also triggers Quick View
            card.addEventListener('click', triggerOpen);
        });

        // Close modal
        const closeModal = () => {
            quickViewModal.classList.remove('active');
            document.body.style.overflow = '';
        };

        modalCloseBtn.addEventListener('click', closeModal);
        quickViewModal.addEventListener('click', (e) => {
            if (e.target === quickViewModal) {
                closeModal();
            }
        });

        // Modal Add to Cart
        if (modalAddToCartBtn) {
            modalAddToCartBtn.addEventListener('click', () => {
                if (activeQuickViewProduct) {
                    addToCart(activeQuickViewProduct);
                    closeModal();
                }
            });
        }
    }

    /* ==========================================
       14. BOUTIQUE VIEWING SCHEDULER MODALS
       ========================================== */
    const bookingModal = document.getElementById('bookingModal');
    const bookingCloseBtn = document.getElementById('bookingCloseBtn');
    const triggerBookingButtons = [
        document.getElementById('bookViewingBtnMobile'),
        document.getElementById('bookViewingBtnSpotlight')
    ];

    if (bookingModal && bookingCloseBtn) {
        const openBookingModal = () => {
            bookingModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        };

        const closeBookingModal = () => {
            bookingModal.classList.remove('active');
            document.body.style.overflow = '';
        };

        triggerBookingButtons.forEach(btn => {
            if (btn) btn.addEventListener('click', openBookingModal);
        });

        bookingCloseBtn.addEventListener('click', closeBookingModal);
        bookingModal.addEventListener('click', (e) => {
            if (e.target === bookingModal) {
                closeBookingModal();
            }
        });
    }

    // Secure Checkout Mock Alert
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            alert('VELORA Gateway Secure System Initializing... In a live production environment, this would transfer securely to Shopify checkout or a premium stripe portal.');
        });
    }
});
