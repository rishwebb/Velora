document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================
       1. PREMIUM LOADING SCREEN
       ========================================== */
    window.addEventListener('load', () => {
        const loader = document.getElementById('loader');
        if (loader) {
            setTimeout(() => {
                loader.classList.add('fade-out');
                setTimeout(() => {
                    loader.style.display = 'none';
                }, 800);
            }, 1000); // Quick fade for sub-pages
        }
    });

    /* ==========================================
       2. STICKY NAVBAR DYNAMICS
       ========================================== */
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
        // Run once on load to catch current scroll
        if (window.scrollY > 50) navbar.classList.add('scrolled');
    }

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
            document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
        });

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
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    /* ==========================================
       5. BESTSELLER SPOTLIGHT SELECTORS (INDEX.HTML ONLY)
       ========================================== */
    const spotlightMainImg = document.getElementById('spotlightMainImg');
    const spotlightTitle = document.getElementById('spotlightProductTitle');
    const spotlightPrice = document.getElementById('spotlightProductPrice');
    const colorLabel = document.getElementById('selectedColorName');
    const colorBubbles = document.querySelectorAll('.color-bubble');
    const galleryThumbs = document.querySelectorAll('.gallery-thumb');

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

    window.selectSpotlightColor = (colorKey, bubbleElement) => {
        colorBubbles.forEach(b => b.classList.remove('active'));
        bubbleElement.classList.add('active');
        
        galleryThumbs.forEach(thumb => {
            thumb.classList.remove('active');
            if (thumb.getAttribute('onclick') && thumb.getAttribute('onclick').includes(colorKey)) {
                thumb.classList.add('active');
            }
        });
        updateSpotlightProduct(colorKey);
    };

    window.changeSpotlightImage = (colorKey, thumbElement) => {
        galleryThumbs.forEach(t => t.classList.remove('active'));
        thumbElement.classList.add('active');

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
        if (dotsContainer) {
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

            if (prevBtn) {
                prevBtn.addEventListener('click', () => {
                    goToSlide(currentSlideIndex - 1);
                    resetAutoSlide();
                });
            }

            if (nextBtn) {
                nextBtn.addEventListener('click', () => {
                    goToSlide(currentSlideIndex + 1);
                    resetAutoSlide();
                });
            }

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
    }

    /* ==========================================
       7. INTERACTIVE MATERIALS CARDS
       ========================================== */
    window.toggleMaterialExpand = (cardElement) => {
        const wasExpanded = cardElement.classList.contains('expanded');
        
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
    const daysVal = document.getElementById('days');
    const hoursVal = document.getElementById('hours');
    const minutesVal = document.getElementById('minutes');
    const secondsVal = document.getElementById('seconds');

    if (daysVal && hoursVal && minutesVal && secondsVal) {
        const countdownTarget = new Date();
        countdownTarget.setDate(countdownTarget.getDate() + 2);
        countdownTarget.setHours(countdownTarget.getHours() + 14);

        function updateCountdown() {
            const now = new Date().getTime();
            const difference = countdownTarget - now;

            if (difference < 0) {
                clearInterval(timerInterval);
                daysVal.textContent = '00';
                hoursVal.textContent = '00';
                minutesVal.textContent = '00';
                secondsVal.textContent = '00';
                return;
            }

            const days = Math.floor(difference / (1000 * 60 * 60 * 24));
            const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((difference % (1000 * 60)) / 1000);

            daysVal.textContent = days.toString().padStart(2, '0');
            hoursVal.textContent = hours.toString().padStart(2, '0');
            minutesVal.textContent = minutes.toString().padStart(2, '0');
            secondsVal.textContent = seconds.toString().padStart(2, '0');
        }

        updateCountdown();
        const timerInterval = setInterval(updateCountdown, 1000);
    }

    /* ==========================================
       9. FAQ ACCORDION LOGIC
       ========================================== */
    window.toggleFaq = (faqItemElement) => {
        const wasActive = faqItemElement.classList.contains('active');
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
    const promoVideo = document.getElementById('promoVideo');

    if (videoOverlay && promoVideo) {
        videoOverlay.addEventListener('click', () => {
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
       12. PERSISTENT SHOPPING CART SYSTEM
       ========================================== */
    // Read cart from localStorage on page load
    let cart = JSON.parse(localStorage.getItem('velora_cart')) || [];
    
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
                window.location.href = 'collections.html';
            });
        }

        cartDrawer.addEventListener('click', (e) => {
            if (e.target === cartDrawer) {
                cartDrawer.classList.remove('active');
            }
        });
    }

    window.openCartDrawer = () => {
        if (cartDrawer) cartDrawer.classList.add('active');
    };

    // Add to cart method
    window.addToCart = (product) => {
        const existingItem = cart.find(item => item.id === product.id && item.engraving === product.engraving);
        
        if (existingItem) {
            existingItem.qty += 1;
        } else {
            cart.push({ ...product, qty: 1 });
        }

        updateCartUI();
        
        setTimeout(() => {
            if (cartDrawer) cartDrawer.classList.add('active');
        }, 200);
    };

    // Update Cart UI and sync with localStorage
    function updateCartUI() {
        // Save to localStorage
        localStorage.setItem('velora_cart', JSON.stringify(cart));

        // Update badge
        const totalQty = cart.reduce((total, item) => total + item.qty, 0);
        if (cartBadge) cartBadge.textContent = totalQty;

        if (!cartEmptyState || !cartItemsList || !cartFooter) return;

        if (cart.length === 0) {
            cartEmptyState.style.display = 'flex';
            cartItemsList.style.display = 'none';
            cartFooter.style.display = 'none';
        } else {
            cartEmptyState.style.display = 'none';
            cartItemsList.style.display = 'flex';
            cartFooter.style.display = 'block';

            cartItemsList.innerHTML = '';
            
            cart.forEach(item => {
                const itemEl = document.createElement('div');
                itemEl.classList.add('cart-item');
                
                const engravingText = item.engraving ? `<p class="cart-item-engraving">Engraving: "${item.engraving}"</p>` : '';
                
                itemEl.innerHTML = `
                    <div class="cart-item-img-wrapper">
                        <img src="${item.img}" alt="${item.name}" class="cart-item-img">
                    </div>
                    <div class="cart-item-info">
                        <h4 class="cart-item-title">${item.name}</h4>
                        ${engravingText}
                        <span class="cart-item-price">$${item.price.toLocaleString()}</span>
                        <div class="cart-item-qty-controls">
                            <button class="qty-btn" onclick="adjustQty('${item.id}', '${item.engraving || ''}', -1)">-</button>
                            <span class="qty-val">${item.qty}</span>
                            <button class="qty-btn" onclick="adjustQty('${item.id}', '${item.engraving || ''}', 1)">+</button>
                        </div>
                    </div>
                    <button class="cart-item-remove-btn" onclick="removeFromCart('${item.id}', '${item.engraving || ''}')" aria-label="Remove item">
                        <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="1.5" fill="none"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                    </button>
                `;
                cartItemsList.appendChild(itemEl);
            });

            const subtotal = cart.reduce((total, item) => total + (item.price * item.qty), 0);
            if (cartSubtotal) cartSubtotal.textContent = `$${subtotal.toLocaleString()}`;
        }
    }

    window.adjustQty = (itemId, engraving, amount) => {
        const item = cart.find(item => item.id === itemId && (item.engraving || '') === engraving);
        if (item) {
            item.qty += amount;
            if (item.qty <= 0) {
                cart = cart.filter(item => !(item.id === itemId && (item.engraving || '') === engraving));
            }
            updateCartUI();
        }
    };

    window.removeFromCart = (itemId, engraving) => {
        cart = cart.filter(item => !(item.id === itemId && (item.engraving || '') === engraving));
        updateCartUI();
    };

    // Initialize Cart UI on load
    updateCartUI();

    // Add to cart click bindings on catalog grids
    const cards = document.querySelectorAll('.product-card');
    cards.forEach(card => {
        const addToCartBtn = card.querySelector('.add-to-cart-btn-small');
        if (addToCartBtn) {
            addToCartBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                const id = card.dataset.id;
                const name = card.dataset.name;
                const price = parseFloat(card.dataset.price);
                const img = card.dataset.img;
                
                window.addToCart({ id, name, price, img, engraving: "" });
            });
        }
    });

    // Add bestseller spotlight watch to cart
    const addSpotlightBtn = document.getElementById('addSpotlightToCart');
    if (addSpotlightBtn) {
        addSpotlightBtn.addEventListener('click', () => {
            let activeColor = 'gold';
            colorBubbles.forEach(bubble => {
                if (bubble.classList.contains('active')) {
                    if (bubble.classList.contains('bubble-silver')) activeColor = 'silver';
                    if (bubble.classList.contains('bubble-rose')) activeColor = 'rose';
                }
            });

            const data = variantData[activeColor];
            const price = parseFloat(data.price.replace(/[$,]/g, ''));
            window.addToCart({
                id: `bestseller-${activeColor}`,
                name: data.title,
                price: price,
                img: data.img,
                engraving: ""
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
        cards.forEach(card => {
            const quickBtn = card.querySelector('.quick-view-btn');
            const triggerOpen = () => {
                const id = card.dataset.id;
                const name = card.dataset.name;
                const price = parseFloat(card.dataset.price);
                const img = card.dataset.img;
                const desc = card.dataset.desc;
                
                activeQuickViewProduct = { id, name, price, img, engraving: "" };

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
            
            card.addEventListener('click', triggerOpen);
        });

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

        if (modalAddToCartBtn) {
            modalAddToCartBtn.addEventListener('click', () => {
                if (activeQuickViewProduct) {
                    window.addToCart(activeQuickViewProduct);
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
        document.getElementById('bookViewingBtnSpotlight'),
        document.getElementById('bookViewingBtnProduct'),
        document.getElementById('bookViewingBtnContact')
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

    /* ==========================================
       15. COLLECTIONS FILTER & SORT LOGIC (COLLECTIONS.HTML)
       ========================================== */
    const filterButtons = document.querySelectorAll('.filter-tab');
    const sortSelect = document.getElementById('collectionSort');
    const catalogGrid = document.querySelector('.catalog-grid');
    const catalogCards = document.querySelectorAll('.catalog-grid .product-card');

    if (filterButtons.length > 0 && catalogGrid) {
        // Category Filtering
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                const filterValue = btn.dataset.filter;

                catalogCards.forEach(card => {
                    const category = card.dataset.category || '';
                    if (filterValue === 'all' || category.toLowerCase().includes(filterValue.toLowerCase())) {
                        card.style.display = 'flex';
                        // Re-trigger scroll reveal entry class
                        card.classList.add('visible');
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });

        // Sorting
        if (sortSelect) {
            sortSelect.addEventListener('change', () => {
                const sortVal = sortSelect.value;
                let sortedCards = Array.from(catalogCards);

                if (sortVal === 'price-asc') {
                    sortedCards.sort((a, b) => parseFloat(a.dataset.price) - parseFloat(b.dataset.price));
                } else if (sortVal === 'price-desc') {
                    sortedCards.sort((a, b) => parseFloat(b.dataset.price) - parseFloat(a.dataset.price));
                } else if (sortVal === 'exclusivity') {
                    // Sort by highest price as a proxy for exclusivity
                    sortedCards.sort((a, b) => parseFloat(b.dataset.price) - parseFloat(a.dataset.price));
                } else {
                    // Default ordering
                    sortedCards.sort((a, b) => a.dataset.id.localeCompare(b.dataset.id));
                }

                // Append sorted cards back to grid
                sortedCards.forEach(card => catalogGrid.appendChild(card));
            });
        }
    }

    /* ==========================================
       16. PRODUCT GALLERY & ENGRAVING LOGIC (PRODUCT.HTML)
       ========================================== */
    const productThumbs = document.querySelectorAll('.product-gallery-thumb');
    const productMainImg = document.getElementById('productMainImg');
    const productEngravingInput = document.getElementById('productEngraving');
    const productAddToCartBtn = document.getElementById('productAddToCart');

    if (productThumbs.length > 0 && productMainImg) {
        productThumbs.forEach(thumb => {
            thumb.addEventListener('click', () => {
                productThumbs.forEach(t => t.classList.remove('active'));
                thumb.classList.add('active');
                
                const newImg = thumb.dataset.img;
                
                productMainImg.style.opacity = '0';
                productMainImg.style.transform = 'scale(0.96)';
                
                setTimeout(() => {
                    productMainImg.src = newImg;
                    productMainImg.style.opacity = '1';
                    productMainImg.style.transform = 'scale(1)';
                }, 250);
            });
        });
    }

    if (productAddToCartBtn) {
        productAddToCartBtn.addEventListener('click', () => {
            const id = productAddToCartBtn.dataset.id;
            const name = productAddToCartBtn.dataset.name;
            const price = parseFloat(productAddToCartBtn.dataset.price);
            const img = productAddToCartBtn.dataset.img;
            const engraving = productEngravingInput ? productEngravingInput.value.trim() : "";

            window.addToCart({ id, name, price, img, engraving });
        });
    }

    /* ==========================================
       17. CONTACT PAGE BOUTIQUE INTERACTIONS (CONTACT.HTML)
       ========================================== */
    const boutiqueCards = document.querySelectorAll('.boutique-card');
    const mapAddress = document.getElementById('selectedBoutiqueAddress');
    const mapPhone = document.getElementById('selectedBoutiquePhone');
    const mapHours = document.getElementById('selectedBoutiqueHours');
    const mapFrame = document.getElementById('boutiqueMapFrame');

    if (boutiqueCards.length > 0) {
        boutiqueCards.forEach(card => {
            card.addEventListener('click', () => {
                boutiqueCards.forEach(c => c.classList.remove('active'));
                card.classList.add('active');

                const name = card.dataset.name;
                const address = card.dataset.address;
                const phone = card.dataset.phone;
                const hours = card.dataset.hours;
                
                if (mapAddress) mapAddress.textContent = address;
                if (mapPhone) mapPhone.textContent = phone;
                if (mapHours) mapHours.textContent = hours;
                
                // Animate detail panel updates
                const mapInfoBox = document.querySelector('.map-info-box');
                if (mapInfoBox) {
                    mapInfoBox.style.opacity = '0.5';
                    setTimeout(() => {
                        mapInfoBox.style.opacity = '1';
                    }, 200);
                }
            });
        });
    }

    // Checkout Notification
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            alert('VELORA Vault Gateway: Initializing secure transaction link. Connecting with priority Swiss couriers.');
        });
    }
});
