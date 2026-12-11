/* ==========================================================================
   AURELIA ATELIER — LUXURY FASHION E-COMMERCE APPLICATION
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. CURATED PRODUCT CATALOG (16 LUXURY ITEMS IN INR)
     ------------------------------------------------------------------------ */
  const COLOR_HEX_MAP = {
    Ivory: '#F7F4EE',
    Champagne: '#DECBB7',
    Sand: '#C2B29B',
    Espresso: '#4A3B32',
    Olive: '#555D4B',
    Navy: '#1F2A38',
    Charcoal: '#232323'
  };

  const PRODUCTS = [
    {
      id: 'aur-001',
      name: 'Mulberry Silk Column Dress',
      category: 'Women',
      price: 18900,
      originalPrice: 22500,
      discount: 16,
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['Champagne', 'Ivory', 'Espresso'],
      inStock: true,
      isNew: true,
      isBestseller: true,
      trending: true,
      rating: 4.9,
      reviews: 128,
      description: 'Bias-cut ankle-length slip silhouette crafted from 22-momme hand-loomed mulberry silk with delicate adjustable rouleau straps.',
      fabric: '100% Pure Mulberry Silk (22 Momme). Dry clean only.',
      fit: 'Fluid bias drape; skims the silhouette gracefully.',
      images: [
        'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80'
      ]
    },
    {
      id: 'aur-002',
      name: 'Belgian Flax Linen Overshirt',
      category: 'Men',
      price: 8450,
      originalPrice: 10500,
      discount: 20,
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      colors: ['Sand', 'Ivory', 'Olive'],
      inStock: true,
      isNew: true,
      isBestseller: true,
      trending: true,
      rating: 4.8,
      reviews: 94,
      description: 'Architectural utility overshirt woven from breathable European flax with genuine mother-of-pearl buttons and concealed placket.',
      fabric: '100% Certified Belgian Linen. Cold gentle wash, line dry.',
      fit: 'Relaxed tailored cut suitable for layering.',
      images: [
        'https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1516826957135-700dedea698c?auto=format&fit=crop&w=900&q=80'
      ]
    },
    {
      id: 'aur-003',
      name: 'Sculpted Double-Breasted Wool Trench',
      category: 'Women',
      price: 28500,
      originalPrice: 34000,
      discount: 16,
      sizes: ['S', 'M', 'L'],
      colors: ['Sand', 'Charcoal'],
      inStock: true,
      isNew: false,
      isBestseller: true,
      trending: true,
      rating: 5.0,
      reviews: 76,
      description: 'Full-length tailored overcoat in double-faced virgin wool featuring wide peak lapels, storm welt pockets, and tonal waist belt.',
      fabric: '90% Virgin Wool, 10% Cashmere. Specialist dry clean.',
      fit: 'Structured shoulder with fluid elongated hem.',
      images: [
        'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1548624313-0396c75e4b1a?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&w=900&q=80'
      ]
    },
    {
      id: 'aur-004',
      name: 'Unstructured Virgin Wool Blazer',
      category: 'Men',
      price: 21900,
      originalPrice: 26000,
      discount: 16,
      sizes: ['M', 'L', 'XL', 'XXL'],
      colors: ['Charcoal', 'Navy', 'Espresso'],
      inStock: true,
      isNew: true,
      isBestseller: false,
      trending: true,
      rating: 4.7,
      reviews: 61,
      description: 'Soft-shouldered Neapolitan-inspired jacket crafted in lightweight Italian wool hopsack for effortless day-to-evening refinement.',
      fabric: '100% Super 130s Italian Wool; Cupro Bemberg lining.',
      fit: 'Contemporary tailored fit with natural drape.',
      images: [
        'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=900&q=80'
      ]
    },
    {
      id: 'aur-005',
      name: 'Palazzo Pleated Crepe Trousers',
      category: 'Women',
      price: 9800,
      originalPrice: 12000,
      discount: 18,
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['Ivory', 'Charcoal', 'Sand'],
      inStock: true,
      isNew: false,
      isBestseller: true,
      trending: false,
      rating: 4.8,
      reviews: 112,
      description: 'High-waisted wide-leg trousers engineered with deep front pleats and clean waistband construction for an elongated silhouette.',
      fabric: '72% Triacetate, 28% Japanese Crepe.',
      fit: 'High-rise waist, full-length wide leg.',
      images: [
        'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=900&q=80'
      ]
    },
    {
      id: 'aur-006',
      name: 'Milano Full-Grain Leather Tote',
      category: 'Accessories',
      price: 16500,
      originalPrice: 19500,
      discount: 15,
      sizes: ['M', 'L'],
      colors: ['Espresso', 'Charcoal', 'Sand'],
      inStock: true,
      isNew: true,
      isBestseller: true,
      trending: true,
      rating: 4.9,
      reviews: 89,
      description: 'Minimalist architectural carryall handcrafted from vegetable-tanned full-grain calfskin with brushed brass hardware and suede interior.',
      fabric: '100% Vegetable-Tanned Full-Grain Leather.',
      fit: 'Fits up to 15-inch laptop; reinforced shoulder straps.',
      images: [
        'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=80'
      ]
    },
    {
      id: 'aur-007',
      name: 'Fine Merino Crewneck Knit',
      category: 'Men',
      price: 7600,
      originalPrice: 9200,
      discount: 17,
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      colors: ['Olive', 'Charcoal', 'Champagne'],
      inStock: true,
      isNew: false,
      isBestseller: false,
      trending: false,
      rating: 4.6,
      reviews: 54,
      description: 'Ultra-fine 16-gauge extra-fine merino sweater finished with saddle shoulders and refined ribbed trims.',
      fabric: '100% Australian Extra-Fine Merino Wool.',
      fit: 'True to size; layers cleanly beneath tailoring.',
      images: [
        'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1614975059251-992f11792b9f?auto=format&fit=crop&w=900&q=80'
      ]
    },
    {
      id: 'aur-008',
      name: 'Artisanal Cashmere & Pashmina Stole',
      category: 'Accessories',
      price: 11200,
      originalPrice: 14000,
      discount: 20,
      sizes: ['M', 'L'],
      colors: ['Ivory', 'Champagne', 'Sand'],
      inStock: true,
      isNew: true,
      isBestseller: false,
      trending: true,
      rating: 4.9,
      reviews: 67,
      description: 'Featherlight hand-woven Himalayan cashmere wrap with subtle eyelash fringe edges for year-round travel and evening warmth.',
      fabric: '100% Pure Ladakh Cashmere.',
      fit: 'Generous 200cm x 70cm editorial wrap dimensions.',
      images: [
        'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?auto=format&fit=crop&w=900&q=80'
      ]
    },
    {
      id: 'aur-009',
      name: 'Junior Organic Linen Nehru Set',
      category: 'Kids',
      price: 4800,
      originalPrice: 5800,
      discount: 17,
      sizes: ['S', 'M', 'L'],
      colors: ['Ivory', 'Sand', 'Olive'],
      inStock: true,
      isNew: true,
      isBestseller: false,
      trending: false,
      rating: 4.8,
      reviews: 42,
      description: 'Breathable organic linen mandarin-collar shirt paired with elasticated drawstring trousers crafted for sensitive skin.',
      fabric: '100% GOTS Certified Organic Linen-Cotton.',
      fit: 'Comfort-first tailored fit for ages 4–12.',
      images: [
        'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=900&q=80'
      ]
    },
    {
      id: 'aur-010',
      name: 'Junior Embroidered Muslin Dress',
      category: 'Kids',
      price: 4400,
      originalPrice: 5200,
      discount: 15,
      sizes: ['S', 'M', 'L'],
      colors: ['Champagne', 'Ivory'],
      inStock: true,
      isNew: false,
      isBestseller: true,
      trending: false,
      rating: 4.9,
      reviews: 51,
      description: 'Tiered cotton-silk muslin dress featuring delicate tonal threadwork and soft mulmul lining for celebratory occasions.',
      fabric: '85% Organic Cotton Muslin, 15% Silk.',
      fit: 'A-line silhouette with back mother-of-pearl closure.',
      images: [
        'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=900&q=80'
      ]
    },
    {
      id: 'aur-011',
      name: 'Draped Cashmere Rib Cardigan',
      category: 'Women',
      price: 14900,
      originalPrice: 17800,
      discount: 16,
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['Champagne', 'Espresso', 'Ivory'],
      inStock: true,
      isNew: false,
      isBestseller: false,
      trending: false,
      rating: 4.7,
      reviews: 39,
      description: 'Plush fisherman-rib knit cardigan with horn buttons and relaxed dropped shoulders for effortless transitional layering.',
      fabric: '70% Cashmere, 30% Silk.',
      fit: 'Relaxed cocoon silhouette.',
      images: [
        'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1583744946564-b52ac1c389c8?auto=format&fit=crop&w=900&q=80'
      ]
    },
    {
      id: 'aur-012',
      name: 'Tailored Gurkha Cotton Trousers',
      category: 'Men',
      price: 7900,
      originalPrice: 9500,
      discount: 17,
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      colors: ['Sand', 'Navy', 'Olive'],
      inStock: true,
      isNew: true,
      isBestseller: false,
      trending: false,
      rating: 4.8,
      reviews: 73,
      description: 'High-waisted double-pleated trousers featuring signature side-buckle waist adjusters in crisp Supima cotton twill.',
      fabric: '100% Long-Staple Supima Cotton Twill.',
      fit: 'Tapered tailored leg with adjustable waist tabs.',
      images: [
        'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=900&q=80'
      ]
    },
    {
      id: 'aur-013',
      name: 'Minimalist Saddle Leather Belt',
      category: 'Accessories',
      price: 4950,
      originalPrice: 6000,
      discount: 18,
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['Espresso', 'Charcoal'],
      inStock: true,
      isNew: false,
      isBestseller: false,
      trending: false,
      rating: 4.7,
      reviews: 48,
      description: 'Hand-burnished Italian bridle leather belt with a custom-cast satin bronze buckle.',
      fabric: '100% Italian Bridle Calfskin; Solid Brass Buckle.',
      fit: '30mm versatile width suited for suiting and denim.',
      images: [
        'https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80'
      ]
    },
    {
      id: 'aur-014',
      name: 'Silk-Blend Poplin Tunic Shirt',
      category: 'Women',
      price: 8900,
      originalPrice: 11000,
      discount: 19,
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      colors: ['Ivory', 'Champagne'],
      inStock: true,
      isNew: true,
      isBestseller: false,
      trending: false,
      rating: 4.8,
      reviews: 64,
      description: 'Crisp longline tunic shirt with elongated French cuffs, side-slit hem, and luminous silk-cotton sheen.',
      fabric: '65% Organic Cotton, 35% Mulberry Silk.',
      fit: 'Oversized architectural drape.',
      images: [
        'https://images.unsplash.com/photo-1598554747436-c9293d6a588f?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&w=900&q=80'
      ]
    },
    {
      id: 'aur-015',
      name: 'Suede Driving Loafers',
      category: 'Men',
      price: 13800,
      originalPrice: 16500,
      discount: 16,
      sizes: ['M', 'L', 'XL'],
      colors: ['Espresso', 'Sand', 'Navy'],
      inStock: false,
      isNew: false,
      isBestseller: false,
      trending: false,
      rating: 4.9,
      reviews: 82,
      description: 'Hand-stitched Blake-welted loafers crafted from water-repellent Italian calf suede with supple leather footbed.',
      fabric: '100% Italian Calf Suede; Leather & Rubber Sole.',
      fit: 'True to European sizing; moulds to foot over time.',
      images: [
        'https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=900&q=80'
      ]
    },
    {
      id: 'aur-016',
      name: 'Tortoiseshell Acetate Sunglasses',
      category: 'Accessories',
      price: 6800,
      originalPrice: 8200,
      discount: 17,
      sizes: ['M'],
      colors: ['Espresso', 'Charcoal'],
      inStock: true,
      isNew: true,
      isBestseller: false,
      trending: false,
      rating: 4.8,
      reviews: 37,
      description: 'Hand-polished Mazzucchelli cellulose acetate frames fitted with Carl Zeiss UV400 polarized mineral lenses.',
      fabric: 'Italian Cellulose Acetate & Zeiss Polarized Lenses.',
      fit: 'Medium universal bridge fit (50-21-145).',
      images: [
        'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=900&q=80'
      ]
    }
  ];

  /* ------------------------------------------------------------------------
     2. APPLICATION STATE & LOCALSTORAGE PERSISTENCE
     ------------------------------------------------------------------------ */
  const STORAGE_KEYS = {
    CART: 'aurelia_cart_v1',
    WISHLIST: 'aurelia_wishlist_v1',
    PROMO: 'aurelia_promo_v1'
  };

  const state = {
    cart: JSON.parse(localStorage.getItem(STORAGE_KEYS.CART) || '[]'),
    wishlist: JSON.parse(localStorage.getItem(STORAGE_KEYS.WISHLIST) || '[]'),
    promoCode: localStorage.getItem(STORAGE_KEYS.PROMO) || '',
    filters: {
      category: 'All',
      search: '',
      maxPrice: 35000,
      size: null,
      color: null,
      inStockOnly: false,
      sort: 'featured'
    },
    quickView: {
      product: null,
      selectedSize: null,
      selectedColor: null,
      qty: 1
    },
    heroIndex: 0,
    reviewIndex: 0,
    checkoutStep: 1
  };

  const saveState = () => {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(state.cart));
    localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(state.wishlist));
    localStorage.setItem(STORAGE_KEYS.PROMO, state.promoCode);
  };

  const formatINR = (amount) => {
    return '₹' + Math.round(amount).toLocaleString('en-IN');
  };

  /* ------------------------------------------------------------------------
     3. DOM REFERENCES
     ------------------------------------------------------------------------ */
  const els = {
    siteHeader: document.getElementById('siteHeader'),
    productGrid: document.getElementById('productGrid'),
    bestsellersGrid: document.getElementById('bestsellersGrid'),
    trendingTrack: document.getElementById('trendingTrack'),
    resultsCountText: document.getElementById('resultsCountText'),
    activeFilterChips: document.getElementById('activeFilterChips'),
    emptyCatalogState: document.getElementById('emptyCatalogState'),
    wishlistCount: document.getElementById('wishlistCount'),
    cartCount: document.getElementById('cartCount'),
    drawerWishlistCount: document.getElementById('drawerWishlistCount'),
    drawerCartCount: document.getElementById('drawerCartCount'),
    toast: document.getElementById('toastNotification')
  };

  /* ------------------------------------------------------------------------
     4. TOAST FEEDBACK UTILITY
     ------------------------------------------------------------------------ */
  let toastTimer = null;

  const syncBodyScrollLock = () => {
    const anyOpen = Boolean(
      document.querySelector('.modal-backdrop.open') ||
      document.querySelector('.side-drawer.open') ||
      document.querySelector('.mobile-nav-drawer.open')
    );
    document.body.classList.toggle('no-scroll', anyOpen);
  };

  const showToast = (message) => {
    els.toast.textContent = message;
    els.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.classList.remove('show');
    }, 3000);
  };

  /* ------------------------------------------------------------------------
     5. HEADER SCROLL, MOBILE NAV & LIVE SEARCH
     ------------------------------------------------------------------------ */
  const initHeaderAndSearch = () => {
    const onScroll = () => {
      if (window.scrollY > 40) {
        els.siteHeader.classList.add('scrolled');
      } else {
        els.siteHeader.classList.remove('scrolled');
      }
      const backBtn = document.getElementById('backToTopBtn');
      if (window.scrollY > 500) {
        backBtn.classList.add('visible');
      } else {
        backBtn.classList.remove('visible');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    document.getElementById('backToTopBtn').addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Mobile Navigation Drawer
    const mobileDrawer = document.getElementById('mobileNavDrawer');
    const mobileBackdrop = document.getElementById('mobileNavBackdrop');
    const toggleMobileNav = (open) => {
      mobileDrawer.classList.toggle('open', open);
      mobileBackdrop.classList.toggle('open', open);
      mobileDrawer.setAttribute('aria-hidden', String(!open));
      syncBodyScrollLock();
    };
    document.getElementById('mobileMenuBtn').addEventListener('click', () => toggleMobileNav(true));
    document.getElementById('closeMobileNavBtn').addEventListener('click', () => toggleMobileNav(false));
    mobileBackdrop.addEventListener('click', () => toggleMobileNav(false));

    // Nav links category filter shortcut
    document.querySelectorAll('[data-nav-filter]').forEach((link) => {
      link.addEventListener('click', () => {
        const cat = link.dataset.navFilter;
        state.filters.category = cat;
        syncCategoryTabsUI();
        renderCatalog();
        toggleMobileNav(false);
      });
    });

    // Live Search with Suggestions
    const searchInput = document.getElementById('liveSearchInput');
    const clearSearchBtn = document.getElementById('clearSearchBtn');
    const suggestionsBox = document.getElementById('searchSuggestions');
    const searchWrapper = document.getElementById('searchWrapper');

    document.getElementById('mobileSearchToggle').addEventListener('click', () => {
      searchWrapper.classList.toggle('mobile-open');
      if (searchWrapper.classList.contains('mobile-open')) searchInput.focus();
    });

    const renderSuggestions = (query) => {
      const trimmed = query.trim().toLowerCase();
      clearSearchBtn.hidden = trimmed.length === 0;
      if (!trimmed) {
        suggestionsBox.hidden = true;
        return;
      }
      const matches = PRODUCTS.filter((p) =>
        p.name.toLowerCase().includes(trimmed) ||
        p.category.toLowerCase().includes(trimmed) ||
        p.fabric.toLowerCase().includes(trimmed) ||
        p.colors.some((c) => c.toLowerCase().includes(trimmed))
      ).slice(0, 5);

      if (matches.length === 0) {
        suggestionsBox.innerHTML = `<div class="suggestion-empty">No silhouettes found for &ldquo;${escapeHtml(query)}&rdquo;</div>`;
      } else {
        suggestionsBox.innerHTML = matches
          .map(
            (p) => `
          <div class="suggestion-item" data-suggest-id="${p.id}" role="option">
            <img src="${p.images[0]}" alt="${escapeHtml(p.name)}" />
            <div class="suggestion-meta">
              <strong>${escapeHtml(p.name)}</strong>
              <span>${p.category} &bull; ${formatINR(p.price)}</span>
            </div>
          </div>`
          )
          .join('');
      }
      suggestionsBox.hidden = false;
    };

    searchInput.addEventListener('input', (e) => {
      state.filters.search = e.target.value;
      renderSuggestions(e.target.value);
      renderCatalog();
    });

    clearSearchBtn.addEventListener('click', () => {
      searchInput.value = '';
      state.filters.search = '';
      suggestionsBox.hidden = true;
      clearSearchBtn.hidden = true;
      renderCatalog();
    });

    suggestionsBox.addEventListener('click', (e) => {
      const item = e.target.closest('[data-suggest-id]');
      if (!item) return;
      suggestionsBox.hidden = true;
      openQuickView(item.dataset.suggestId);
    });

    document.addEventListener('click', (e) => {
      if (!searchWrapper.contains(e.target)) {
        suggestionsBox.hidden = true;
      }
    });
  };

  /* ------------------------------------------------------------------------
     6. HERO SLIDER & TESTIMONIAL SLIDER
     ------------------------------------------------------------------------ */
  const initHeroSlider = () => {
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.hero-dot');
    let autoTimer = null;

    const goToSlide = (idx) => {
      state.heroIndex = (idx + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle('active', i === state.heroIndex));
      dots.forEach((d, i) => d.classList.toggle('active', i === state.heroIndex));
    };

    const startAuto = () => {
      clearInterval(autoTimer);
      autoTimer = setInterval(() => goToSlide(state.heroIndex + 1), 6500);
    };

    document.getElementById('heroPrev').addEventListener('click', () => {
      goToSlide(state.heroIndex - 1);
      startAuto();
    });
    document.getElementById('heroNext').addEventListener('click', () => {
      goToSlide(state.heroIndex + 1);
      startAuto();
    });
    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        goToSlide(Number(dot.dataset.slideTo));
        startAuto();
      });
    });

    startAuto();
  };

  const initTestimonialSlider = () => {
    const cards = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.review-dot');

    const showReview = (idx) => {
      state.reviewIndex = (idx + cards.length) % cards.length;
      cards.forEach((c, i) => c.classList.toggle('active', i === state.reviewIndex));
      dots.forEach((d, i) => d.classList.toggle('active', i === state.reviewIndex));
    };

    document.getElementById('reviewPrev').addEventListener('click', () => showReview(state.reviewIndex - 1));
    document.getElementById('reviewNext').addEventListener('click', () => showReview(state.reviewIndex + 1));
    dots.forEach((dot) => {
      dot.addEventListener('click', () => showReview(Number(dot.dataset.review)));
    });
  };

  /* ------------------------------------------------------------------------
     7. PRODUCT CARD COMPONENT & CATALOG FILTERING
     ------------------------------------------------------------------------ */
  const escapeHtml = (str) => {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  };

  const createProductCardHTML = (product) => {
    const isWishlisted = state.wishlist.includes(product.id);
    const secondaryImg = product.images[1] || product.images[0];

    return `
      <article class="product-card" data-product-id="${product.id}">
        <div class="product-media">
          <div class="product-badges">
            ${product.isNew ? '<span class="badge-tag">New Arrival</span>' : ''}
            ${product.isBestseller ? '<span class="badge-tag bestseller">Bestseller</span>' : ''}
            ${!product.inStock ? '<span class="badge-tag soldout">Sold Out</span>' : ''}
          </div>

          <button type="button" class="card-wishlist-btn ${isWishlisted ? 'wishlisted' : ''}" data-action="wishlist" data-id="${product.id}" aria-label="Toggle Wishlist">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>

          <img class="img-primary" src="${product.images[0]}" alt="${escapeHtml(product.name)}" loading="lazy" />
          <img class="img-secondary" src="${secondaryImg}" alt="${escapeHtml(product.name)} alternate view" loading="lazy" />

          <div class="card-hover-actions">
            <button type="button" class="card-action-btn btn-quick-view" data-action="quickview" data-id="${product.id}">Quick View</button>
            <button type="button" class="card-action-btn btn-quick-add" data-action="quickadd" data-id="${product.id}" ${!product.inStock ? 'disabled' : ''}>
              ${product.inStock ? 'Add to Bag' : 'Out of Stock'}
            </button>
          </div>
        </div>

        <div class="product-info">
          <div class="product-meta-top">
            <span>${product.category}</span>
            <span class="product-rating">&#9733; ${product.rating.toFixed(1)} (${product.reviews})</span>
          </div>
          <h3 class="product-title" data-action="quickview" data-id="${product.id}">${escapeHtml(product.name)}</h3>
          <div class="product-price-row">
            <span class="current-price">${formatINR(product.price)}</span>
            <span class="original-price">${formatINR(product.originalPrice)}</span>
            <span class="discount-pct">${product.discount}% OFF</span>
          </div>
        </div>
      </article>
    `;
  };

  const getFilteredProducts = () => {
    const { category, search, maxPrice, size, color, inStockOnly, sort } = state.filters;
    const query = search.trim().toLowerCase();

    let list = PRODUCTS.filter((p) => {
      if (category === 'New Arrivals' && !p.isNew) return false;
      if (category !== 'All' && category !== 'New Arrivals' && p.category !== category) return false;
      if (p.price > maxPrice) return false;
      if (size && !p.sizes.includes(size)) return false;
      if (color && !p.colors.includes(color)) return false;
      if (inStockOnly && !p.inStock) return false;
      if (query) {
        const hay = `${p.name} ${p.category} ${p.fabric} ${p.colors.join(' ')}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    switch (sort) {
      case 'newest':
        list.sort((a, b) => Number(b.isNew) - Number(a.isNew));
        break;
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        list.sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }

    return list;
  };

  const renderActiveFilterChips = () => {
    const chips = [];
    const { category, maxPrice, size, color, inStockOnly, search } = state.filters;
    if (category !== 'All') chips.push(`Category: ${category}`);
    if (maxPrice < 35000) chips.push(`Up to ${formatINR(maxPrice)}`);
    if (size) chips.push(`Size: ${size}`);
    if (color) chips.push(`Color: ${color}`);
    if (inStockOnly) chips.push('In Stock Only');
    if (search.trim()) chips.push(`Search: "${escapeHtml(search.trim())}"`);

    els.activeFilterChips.innerHTML = chips.map((c) => `<span class="filter-chip">${c}</span>`).join('');
  };

  const renderCatalog = () => {
    const filtered = getFilteredProducts();
    els.resultsCountText.textContent = `Showing ${filtered.length} ${filtered.length === 1 ? 'piece' : 'pieces'}`;
    renderActiveFilterChips();

    if (filtered.length === 0) {
      els.productGrid.innerHTML = '';
      els.emptyCatalogState.hidden = false;
    } else {
      els.emptyCatalogState.hidden = true;
      els.productGrid.innerHTML = filtered.map(createProductCardHTML).join('');
    }
  };

  const renderCuratedShelves = () => {
    const trendingItems = PRODUCTS.filter((p) => p.trending);
    els.trendingTrack.innerHTML = trendingItems.map(createProductCardHTML).join('');

    const bestsellers = PRODUCTS.filter((p) => p.isBestseller).slice(0, 4);
    els.bestsellersGrid.innerHTML = bestsellers.map(createProductCardHTML).join('');
  };

  const syncCategoryTabsUI = () => {
    document.querySelectorAll('.cat-tab').forEach((tab) => {
      tab.classList.toggle('active', tab.dataset.category === state.filters.category);
    });
  };

  const resetAllFilters = () => {
    state.filters = {
      category: 'All',
      search: '',
      maxPrice: 35000,
      size: null,
      color: null,
      inStockOnly: false,
      sort: 'featured'
    };
    document.getElementById('liveSearchInput').value = '';
    document.getElementById('clearSearchBtn').hidden = true;
    document.getElementById('priceRangeInput').value = 35000;
    document.getElementById('priceRangeValue').textContent = formatINR(35000);
    document.getElementById('inStockCheckbox').checked = false;
    document.getElementById('sortSelect').value = 'featured';
    document.querySelectorAll('.size-pill').forEach((b) => b.classList.remove('active'));
    document.querySelectorAll('.swatch-btn').forEach((b) => b.classList.remove('active'));
    syncCategoryTabsUI();
    renderCatalog();
  };

  const initCatalogControls = () => {
    // Category tabs
    document.getElementById('categoryTabs').addEventListener('click', (e) => {
      const btn = e.target.closest('.cat-tab');
      if (!btn) return;
      state.filters.category = btn.dataset.category;
      syncCategoryTabsUI();
      renderCatalog();
    });

    // Toggle filter panel
    const toggleBtn = document.getElementById('toggleFiltersBtn');
    const refinePanel = document.getElementById('refinePanel');
    toggleBtn.addEventListener('click', () => {
      const isCollapsed = refinePanel.classList.toggle('collapsed');
      toggleBtn.setAttribute('aria-expanded', String(!isCollapsed));
    });

    // Sort select
    document.getElementById('sortSelect').addEventListener('change', (e) => {
      state.filters.sort = e.target.value;
      renderCatalog();
    });

    // Price range
    const priceInput = document.getElementById('priceRangeInput');
    const priceVal = document.getElementById('priceRangeValue');
    priceInput.addEventListener('input', (e) => {
      state.filters.maxPrice = Number(e.target.value);
      priceVal.textContent = formatINR(state.filters.maxPrice);
      renderCatalog();
    });

    // Size pills
    document.getElementById('sizeFilterPills').addEventListener('click', (e) => {
      const pill = e.target.closest('.size-pill');
      if (!pill) return;
      const chosen = pill.dataset.size;
      state.filters.size = state.filters.size === chosen ? null : chosen;
      document.querySelectorAll('.size-pill').forEach((p) => {
        p.classList.toggle('active', p.dataset.size === state.filters.size);
      });
      renderCatalog();
    });

    // Color swatches
    document.getElementById('colorFilterSwatches').addEventListener('click', (e) => {
      const swatch = e.target.closest('.swatch-btn');
      if (!swatch) return;
      const chosen = swatch.dataset.color;
      state.filters.color = state.filters.color === chosen ? null : chosen;
      document.querySelectorAll('.swatch-btn').forEach((s) => {
        s.classList.toggle('active', s.dataset.color === state.filters.color);
      });
      renderCatalog();
    });

    // Availability checkbox
    document.getElementById('inStockCheckbox').addEventListener('change', (e) => {
      state.filters.inStockOnly = e.target.checked;
      renderCatalog();
    });

    // Reset buttons
    document.getElementById('resetFiltersBtn').addEventListener('click', resetAllFilters);
    document.getElementById('emptyResetBtn').addEventListener('click', resetAllFilters);

    // Trending horizontal scroll arrows
    document.getElementById('trendingPrev').addEventListener('click', () => {
      els.trendingTrack.scrollBy({ left: -320, behavior: 'smooth' });
    });
    document.getElementById('trendingNext').addEventListener('click', () => {
      els.trendingTrack.scrollBy({ left: 320, behavior: 'smooth' });
    });

    // Delegated clicks on product cards across all grids
    document.addEventListener('click', (e) => {
      const actionEl = e.target.closest('[data-action]');
      if (!actionEl) return;
      const { action, id } = actionEl.dataset;
      if (action === 'wishlist') {
        toggleWishlist(id);
      } else if (action === 'quickview') {
        openQuickView(id);
      } else if (action === 'quickadd') {
        openQuickView(id, true);
      }
    });
  };

  /* ------------------------------------------------------------------------
     8. PRODUCT QUICK VIEW MODAL & SIZE CHART
     ------------------------------------------------------------------------ */
  const openQuickView = (productId, promptSize = false) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    state.quickView = {
      product,
      selectedSize: null,
      selectedColor: product.colors[0],
      qty: 1
    };

    document.getElementById('qvBadges').innerHTML = [
      product.isNew ? '<span class="badge-tag">New Arrival</span>' : '',
      product.isBestseller ? '<span class="badge-tag bestseller">Bestseller</span>' : ''
    ].join('');

    document.getElementById('qvCategory').textContent = product.category;
    document.getElementById('qvTitle').textContent = product.name;
    document.getElementById('qvStars').textContent = '★'.repeat(Math.round(product.rating));
    document.getElementById('qvReviews').textContent = `${product.rating.toFixed(1)} (${product.reviews} verified reviews)`;
    document.getElementById('qvPrice').textContent = formatINR(product.price);
    document.getElementById('qvOriginalPrice').textContent = formatINR(product.originalPrice);
    document.getElementById('qvDiscount').textContent = `${product.discount}% OFF`;
    document.getElementById('qvDescription').textContent = product.description;
    document.getElementById('qvFabric').textContent = product.fabric;
    document.getElementById('qvFit').textContent = product.fit;
    document.getElementById('qvQtyValue').textContent = '1';
    document.getElementById('qvSelectedSizeLabel').textContent = 'Required';
    document.getElementById('qvSizeError').hidden = !promptSize;

    // Main image & Thumbnails
    const mainImg = document.getElementById('qvMainImg');
    mainImg.src = product.images[0];
    mainImg.alt = product.name;

    const thumbsContainer = document.getElementById('qvThumbs');
    thumbsContainer.innerHTML = product.images
      .map(
        (img, idx) => `
      <button type="button" class="qv-thumb-btn ${idx === 0 ? 'active' : ''}" data-img-src="${img}">
        <img src="${img}" alt="${escapeHtml(product.name)} angle ${idx + 1}" />
      </button>`
      )
      .join('');

    // Color swatches
    document.getElementById('qvSelectedColorName').textContent = product.colors[0];
    document.getElementById('qvColorSwatches').innerHTML = product.colors
      .map(
        (c, idx) => `
      <button type="button" class="swatch-btn ${idx === 0 ? 'active' : ''}" data-qv-color="${c}" title="${c}" style="background:${COLOR_HEX_MAP[c] || '#DDD'};"></button>`
      )
      .join('');

    // Size buttons
    document.getElementById('qvSizeGrid').innerHTML = product.sizes
      .map((s) => `<button type="button" class="qv-size-btn" data-qv-size="${s}">${s}</button>`)
      .join('');

    const addBtn = document.getElementById('qvAddToBagBtn');
    addBtn.disabled = !product.inStock;
    addBtn.textContent = product.inStock ? 'Add to Bag' : 'Out of Stock';

    syncQuickViewWishlistBtn();

    const modal = document.getElementById('quickViewModal');
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    syncBodyScrollLock();
  };

  const closeQuickView = () => {
    const modal = document.getElementById('quickViewModal');
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    syncBodyScrollLock();
  };

  const syncQuickViewWishlistBtn = () => {
    if (!state.quickView.product) return;
    const btn = document.getElementById('qvWishlistBtn');
    btn.classList.toggle('wishlisted', state.wishlist.includes(state.quickView.product.id));
  };

  const initQuickViewControls = () => {
    document.getElementById('closeQuickViewBtn').addEventListener('click', closeQuickView);
    document.getElementById('quickViewModal').addEventListener('click', (e) => {
      if (e.target.id === 'quickViewModal') closeQuickView();
    });

    // Thumbnail switch
    document.getElementById('qvThumbs').addEventListener('click', (e) => {
      const btn = e.target.closest('.qv-thumb-btn');
      if (!btn) return;
      document.getElementById('qvMainImg').src = btn.dataset.imgSrc;
      document.querySelectorAll('.qv-thumb-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
    });

    // Color select
    document.getElementById('qvColorSwatches').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-qv-color]');
      if (!btn) return;
      state.quickView.selectedColor = btn.dataset.qvColor;
      document.getElementById('qvSelectedColorName').textContent = state.quickView.selectedColor;
      document.querySelectorAll('#qvColorSwatches .swatch-btn').forEach((b) => {
        b.classList.toggle('active', b.dataset.qvColor === state.quickView.selectedColor);
      });
    });

    // Size select
    document.getElementById('qvSizeGrid').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-qv-size]');
      if (!btn) return;
      state.quickView.selectedSize = btn.dataset.qvSize;
      document.getElementById('qvSelectedSizeLabel').textContent = state.quickView.selectedSize;
      document.getElementById('qvSizeError').hidden = true;
      document.querySelectorAll('.qv-size-btn').forEach((b) => {
        b.classList.toggle('active', b.dataset.qvSize === state.quickView.selectedSize);
      });
    });

    // Quantity buttons
    document.getElementById('qvQtyMinus').addEventListener('click', () => {
      if (state.quickView.qty > 1) {
        state.quickView.qty -= 1;
        document.getElementById('qvQtyValue').textContent = String(state.quickView.qty);
      }
    });
    document.getElementById('qvQtyPlus').addEventListener('click', () => {
      if (state.quickView.qty < 10) {
        state.quickView.qty += 1;
        document.getElementById('qvQtyValue').textContent = String(state.quickView.qty);
      }
    });

    // Add to Bag validation & action
    document.getElementById('qvAddToBagBtn').addEventListener('click', () => {
      const { product, selectedSize, selectedColor, qty } = state.quickView;
      if (!product || !product.inStock) return;
      if (!selectedSize) {
        document.getElementById('qvSizeError').hidden = false;
        return;
      }
      addToCart(product.id, selectedSize, selectedColor, qty);
      closeQuickView();
      openCartDrawer();
    });

    // Wishlist button inside Quick View
    document.getElementById('qvWishlistBtn').addEventListener('click', () => {
      if (!state.quickView.product) return;
      toggleWishlist(state.quickView.product.id);
      syncQuickViewWishlistBtn();
    });

    // Size Chart Popup
    const sizeChartModal = document.getElementById('sizeChartModal');
    const toggleSizeChart = (open) => {
      sizeChartModal.classList.toggle('open', open);
      sizeChartModal.setAttribute('aria-hidden', String(!open));
    };
    document.getElementById('openSizeChartBtn').addEventListener('click', () => toggleSizeChart(true));
    document.getElementById('footerSizeGuideBtn').addEventListener('click', () => toggleSizeChart(true));
    document.getElementById('closeSizeChartBtn').addEventListener('click', () => toggleSizeChart(false));
    sizeChartModal.addEventListener('click', (e) => {
      if (e.target === sizeChartModal) toggleSizeChart(false);
    });
  };

  /* ------------------------------------------------------------------------
     9. WISHLIST & SHOPPING CART DRAWERS + GST / PROMO CALCULATIONS
     ------------------------------------------------------------------------ */
  const toggleWishlist = (productId) => {
    const idx = state.wishlist.indexOf(productId);
    if (idx > -1) {
      state.wishlist.splice(idx, 1);
      showToast('Removed from your wishlist');
    } else {
      state.wishlist.push(productId);
      showToast('Saved to your wishlist');
    }
    saveState();
    updateWishlistUI();
    renderCatalog();
    renderCuratedShelves();
  };

  const updateWishlistUI = () => {
    const count = state.wishlist.length;
    els.wishlistCount.textContent = String(count);
    els.drawerWishlistCount.textContent = String(count);

    const container = document.getElementById('wishlistItemsContainer');
    if (count === 0) {
      container.innerHTML = `<div class="drawer-empty"><p>Your wishlist is currently empty.</p></div>`;
      return;
    }

    container.innerHTML = state.wishlist
      .map((id) => PRODUCTS.find((p) => p.id === id))
      .filter(Boolean)
      .map(
        (p) => `
      <div class="cart-item-row">
        <img src="${p.images[0]}" alt="${escapeHtml(p.name)}" />
        <div>
          <div class="cart-item-top">
            <h4>${escapeHtml(p.name)}</h4>
            <button type="button" data-remove-wish="${p.id}" aria-label="Remove">&times;</button>
          </div>
          <p class="cart-item-variant">${p.category} &bull; ${formatINR(p.price)}</p>
          <button type="button" class="btn btn-outline-dark btn-sm" data-move-wish="${p.id}">Select Size &amp; Add</button>
        </div>
      </div>`
      )
      .join('');
  };

  const addToCart = (productId, size, color, qty = 1) => {
    const existing = state.cart.find(
      (item) => item.productId === productId && item.size === size && item.color === color
    );
    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({ productId, size, color, qty });
    }
    saveState();
    updateCartUI();
    showToast('Added to your shopping bag');
  };

  const calculateCartTotals = () => {
    let subtotal = 0;
    let totalItems = 0;

    state.cart.forEach((item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      if (product) {
        subtotal += product.price * item.qty;
        totalItems += item.qty;
      }
    });

    const hasSave10 = state.promoCode.toUpperCase() === 'SAVE10';
    const discount = hasSave10 ? Math.round(subtotal * 0.1) : 0;
    const taxableAmount = Math.max(0, subtotal - discount);
    const gst = Math.round(taxableAmount * 0.12); // 12% Apparel GST
    const grandTotal = taxableAmount + gst;

    return { subtotal, discount, gst, grandTotal, totalItems, hasSave10 };
  };

  const updateCartUI = () => {
    const { subtotal, discount, gst, grandTotal, totalItems, hasSave10 } = calculateCartTotals();
    els.cartCount.textContent = String(totalItems);
    els.drawerCartCount.textContent = String(totalItems);

    const container = document.getElementById('cartItemsContainer');
    const footer = document.getElementById('cartFooter');

    const clearBtn = document.getElementById('clearCartBtn');
    if (state.cart.length === 0) {
      container.innerHTML = `<div class="drawer-empty"><p>Your shopping bag is empty.</p><p style="font-size:0.84rem;margin-top:8px;">Explore our curated collection to add pieces.</p></div>`;
      footer.hidden = true;
      if (clearBtn) clearBtn.hidden = true;
      return;
    }

    footer.hidden = false;
    if (clearBtn) clearBtn.hidden = false;
    container.innerHTML = state.cart
      .map((item, index) => {
        const p = PRODUCTS.find((prod) => prod.id === item.productId);
        if (!p) return '';
        return `
        <div class="cart-item-row">
          <img src="${p.images[0]}" alt="${escapeHtml(p.name)}" />
          <div>
            <div class="cart-item-top">
              <h4>${escapeHtml(p.name)}</h4>
              <button type="button" data-cart-remove="${index}" aria-label="Remove item">&times;</button>
            </div>
            <p class="cart-item-variant">Size: ${item.size} &bull; Color: ${item.color}</p>
            <div class="cart-item-bottom">
              <div class="mini-qty">
                <button type="button" data-cart-dec="${index}" aria-label="Decrease">&minus;</button>
                <span>${item.qty}</span>
                <button type="button" data-cart-inc="${index}" aria-label="Increase">+</button>
              </div>
              <strong>${formatINR(p.price * item.qty)}</strong>
            </div>
          </div>
        </div>`;
      })
      .join('');

    document.getElementById('cartSubtotal').textContent = formatINR(subtotal);
    const discountRow = document.getElementById('cartDiscountRow');
    if (hasSave10 && discount > 0) {
      discountRow.hidden = false;
      document.getElementById('cartDiscountAmount').textContent = `−${formatINR(discount)}`;
    } else {
      discountRow.hidden = true;
    }
    document.getElementById('cartGstAmount').textContent = formatINR(gst);
    document.getElementById('cartGrandTotal').textContent = formatINR(grandTotal);
  };

  const openCartDrawer = () => {
    const cartDrawer = document.getElementById('cartDrawer');
    const cartBackdrop = document.getElementById('cartBackdrop');
    if (cartDrawer) {
      cartDrawer.classList.add('open');
      cartDrawer.setAttribute('aria-hidden', 'false');
    }
    if (cartBackdrop) {
      cartBackdrop.classList.add('open');
    }
    syncBodyScrollLock();
  };

  const closeCartDrawer = () => {
    const cartDrawer = document.getElementById('cartDrawer');
    const cartBackdrop = document.getElementById('cartBackdrop');
    if (cartDrawer) {
      cartDrawer.classList.remove('open');
      cartDrawer.setAttribute('aria-hidden', 'true');
    }
    if (cartBackdrop) {
      cartBackdrop.classList.remove('open');
    }
    syncBodyScrollLock();
  };

  const initDrawers = () => {
    // Wishlist Drawer
    const wishDrawer = document.getElementById('wishlistDrawer');
    const wishBackdrop = document.getElementById('wishlistBackdrop');
    const toggleWish = (open) => {
      wishDrawer.classList.toggle('open', open);
      wishBackdrop.classList.toggle('open', open);
      wishDrawer.setAttribute('aria-hidden', String(!open));
      syncBodyScrollLock();
    };
    document.getElementById('openWishlistBtn').addEventListener('click', () => toggleWish(true));
    document.getElementById('closeWishlistBtn').addEventListener('click', () => toggleWish(false));
    wishBackdrop.addEventListener('click', () => toggleWish(false));

    document.getElementById('wishlistItemsContainer').addEventListener('click', (e) => {
      const rem = e.target.closest('[data-remove-wish]');
      if (rem) {
        toggleWishlist(rem.dataset.removeWish);
        return;
      }
      const move = e.target.closest('[data-move-wish]');
      if (move) {
        toggleWish(false);
        openQuickView(move.dataset.moveWish, true);
      }
    });

    // Cart Drawer
    document.getElementById('openCartBtn').addEventListener('click', openCartDrawer);

    const closeCartBtnEl = document.getElementById('closeCartBtn');
    const cartBackdropEl = document.getElementById('cartBackdrop');
    if (closeCartBtnEl) {
      closeCartBtnEl.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        closeCartDrawer();
      });
    }
    if (cartBackdropEl) {
      cartBackdropEl.addEventListener('click', (e) => {
        e.preventDefault();
        closeCartDrawer();
      });
    }

    document.getElementById('closeCartBtn').addEventListener('click', closeCartDrawer);
    document.getElementById('continueShoppingBtn').addEventListener('click', closeCartDrawer);
    document.getElementById('cartBackdrop').addEventListener('click', closeCartDrawer);

    document.getElementById('clearCartBtn').addEventListener('click', () => {
      state.cart = [];
      state.promoCode = '';
      document.getElementById('promoInput').value = '';
      document.getElementById('promoStatus').textContent = '';
      saveState();
      updateCartUI();
      showToast('Shopping bag cleared');
    });

    document.getElementById('cartItemsContainer').addEventListener('click', (e) => {
      const inc = e.target.closest('[data-cart-inc]');
      const dec = e.target.closest('[data-cart-dec]');
      const rem = e.target.closest('[data-cart-remove]');

      if (inc) {
        state.cart[Number(inc.dataset.cartInc)].qty += 1;
      } else if (dec) {
        const idx = Number(dec.dataset.cartDec);
        if (state.cart[idx].qty > 1) {
          state.cart[idx].qty -= 1;
        } else {
          state.cart.splice(idx, 1);
        }
      } else if (rem) {
        state.cart.splice(Number(rem.dataset.cartRemove), 1);
      } else {
        return;
      }
      saveState();
      updateCartUI();
    });

    // Promo Code SAVE10
    const promoInput = document.getElementById('promoInput');
    const promoStatus = document.getElementById('promoStatus');
    if (state.promoCode === 'SAVE10') {
      promoInput.value = 'SAVE10';
      promoStatus.textContent = 'Code SAVE10 applied (10% privilege discount).';
    }

    document.getElementById('promoForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const code = promoInput.value.trim().toUpperCase();
      if (code === 'SAVE10') {
        state.promoCode = 'SAVE10';
        promoStatus.textContent = 'Code SAVE10 applied — 10% off your order.';
        saveState();
        updateCartUI();
      } else {
        promoStatus.textContent = 'Invalid code. Try SAVE10 for 10% off.';
      }
    });
  };

  /* ------------------------------------------------------------------------
     10. MULTI-STEP CHECKOUT EXPERIENCE
     ------------------------------------------------------------------------ */
  const initCheckout = () => {
    const modal = document.getElementById('checkoutModal');
    const flowContainer = document.getElementById('checkoutFlowContainer');
    const confirmScreen = document.getElementById('orderConfirmationScreen');
    const errorMsg = document.getElementById('checkoutErrorMsg');
    const prevBtn = document.getElementById('checkoutPrevBtn');
    const nextBtn = document.getElementById('checkoutNextBtn');
    const submitBtn = document.getElementById('checkoutSubmitBtn');

    const renderStep = (step) => {
      state.checkoutStep = step;
      errorMsg.hidden = true;

      document.querySelectorAll('.step-item').forEach((el) => {
        const s = Number(el.dataset.step);
        el.classList.toggle('active', s === step);
        el.classList.toggle('completed', s < step);
      });

      document.querySelectorAll('.checkout-step-pane').forEach((pane) => {
        pane.classList.toggle('active', Number(pane.dataset.pane) === step);
      });

      prevBtn.hidden = step === 1;
      nextBtn.hidden = step === 4;
      submitBtn.hidden = step !== 4;

      if (step === 4) {
        renderOrderReview();
      }
    };

    const validateCurrentStep = () => {
      errorMsg.hidden = true;
      if (state.checkoutStep === 1) {
        const name = document.getElementById('custName').value.trim();
        const email = document.getElementById('custEmail').value.trim();
        const phone = document.getElementById('custPhone').value.trim();
        if (name.length < 2) return 'Please enter your full name.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Please enter a valid email address.';
        if (!/^\d{10}$/.test(phone)) return 'Please enter a valid 10-digit phone number.';
      }
      if (state.checkoutStep === 2) {
        const addr = document.getElementById('shipAddress').value.trim();
        const city = document.getElementById('shipCity').value.trim();
        const st = document.getElementById('shipState').value;
        const pin = document.getElementById('shipPin').value.trim();
        if (addr.length < 5) return 'Please enter your complete street address.';
        if (!city) return 'Please enter your city.';
        if (!st) return 'Please select your state.';
        if (!/^\d{6}$/.test(pin)) return 'Please enter a valid 6-digit PIN code.';
      }
      return null;
    };

    const renderOrderReview = () => {
      const { subtotal, discount, gst, grandTotal, hasSave10 } = calculateCartTotals();
      const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;
      const custName = escapeHtml(document.getElementById('custName').value.trim());
      const shipCity = escapeHtml(document.getElementById('shipCity').value.trim());
      const shipState = escapeHtml(document.getElementById('shipState').value);

      const itemsHtml = state.cart
        .map((item) => {
          const p = PRODUCTS.find((prod) => prod.id === item.productId);
          return `<div class="review-line"><span>${escapeHtml(p.name)} (${item.size}, ${item.color}) &times; ${item.qty}</span><strong>${formatINR(p.price * item.qty)}</strong></div>`;
        })
        .join('');

      document.getElementById('checkoutReviewBox').innerHTML = `
        <p style="margin-bottom:10px;"><strong>Delivering to:</strong> ${custName}, ${shipCity}, ${shipState} &bull; <strong>Payment:</strong> ${paymentMethod}</p>
        <hr style="border:none;border-top:1px solid rgba(0,0,0,0.1);margin:10px 0;" />
        ${itemsHtml}
        <hr style="border:none;border-top:1px solid rgba(0,0,0,0.1);margin:10px 0;" />
        <div class="review-line"><span>Subtotal</span><span>${formatINR(subtotal)}</span></div>
        ${hasSave10 ? `<div class="review-line" style="color:#2B5B3C;"><span>Discount (SAVE10)</span><span>&minus;${formatINR(discount)}</span></div>` : ''}
        <div class="review-line"><span>GST (12%)</span><span>${formatINR(gst)}</span></div>
        <div class="review-line" style="font-size:1.05rem;font-weight:600;margin-top:6px;"><span>Total Payable</span><span>${formatINR(grandTotal)}</span></div>
      `;
    };

    document.getElementById('proceedCheckoutBtn').addEventListener('click', () => {
      if (state.cart.length === 0) return;
      closeCartDrawer();
      flowContainer.hidden = false;
      confirmScreen.hidden = true;
      renderStep(1);
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
    });

    const closeCheckout = () => {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
    };

    document.getElementById('closeCheckoutBtn').addEventListener('click', closeCheckout);
    document.getElementById('finishOrderBtn').addEventListener('click', closeCheckout);

    prevBtn.addEventListener('click', () => {
      if (state.checkoutStep > 1) renderStep(state.checkoutStep - 1);
    });

    nextBtn.addEventListener('click', () => {
      const err = validateCurrentStep();
      if (err) {
        errorMsg.textContent = err;
        errorMsg.hidden = false;
        return;
      }
      if (state.checkoutStep < 4) renderStep(state.checkoutStep + 1);
    });

    document.getElementById('checkoutForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const { grandTotal, totalItems } = calculateCartTotals();
      const orderId = 'AUR-' + Math.floor(100000 + Math.random() * 900000);
      const custName = escapeHtml(document.getElementById('custName').value.trim());
      const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;

      document.getElementById('confirmedOrderId').textContent = orderId;
      document.getElementById('confirmationSummaryCard').innerHTML = `
        <div class="review-line"><span>Patron</span><strong>${custName}</strong></div>
        <div class="review-line"><span>Pieces Ordered</span><strong>${totalItems}</strong></div>
        <div class="review-line"><span>Selected Payment</span><strong>${paymentMethod} (Simulated)</strong></div>
        <div class="review-line"><span>Total Amount</span><strong>${formatINR(grandTotal)}</strong></div>
      `;

      // Clear cart after order simulation
      state.cart = [];
      state.promoCode = '';
      saveState();
      updateCartUI();

      flowContainer.hidden = true;
      confirmScreen.hidden = false;
    });
  };

  /* ------------------------------------------------------------------------
     11. NEWSLETTER, FOOTER INFO & SCROLL REVEAL
     ------------------------------------------------------------------------ */
  const initNewsletterAndReveal = () => {
    const form = document.getElementById('newsletterForm');
    const emailInput = document.getElementById('newsletterEmail');
    const feedback = document.getElementById('newsletterFeedback');

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = emailInput.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        feedback.textContent = 'Please enter a valid email address.';
        feedback.className = 'form-feedback error';
        return;
      }
      feedback.textContent = 'Welcome to Aurelia Atelier. Use code SAVE10 at checkout for 10% off.';
      feedback.className = 'form-feedback success';
      emailInput.value = '';
    });

    // Footer informational links feedback
    document.querySelectorAll('.footer-info-link').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const messages = {
          shipping: 'Complimentary insured shipping across India within 2–4 business days.',
          returns: '14-day complimentary doorstep returns and size exchanges on all unworn garments.',
          track: 'Order tracking links are dispatched via email and SMS upon atelier dispatch.',
          privacy: 'Your personal preferences and local bag data remain strictly private.',
          terms: 'All garments are crafted in limited batches under Aurelia Atelier India terms.'
        };
        showToast(messages[link.dataset.info] || 'Aurelia Atelier Client Concierge');
      });
    });

    // IntersectionObserver for subtle fade-in-on-scroll
    const reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('in-view');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      reveals.forEach((el) => observer.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add('in-view'));
    }

    // Escape key closes open modals/drawers
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeQuickView();
        closeCartDrawer();
        document.getElementById('sizeChartModal').classList.remove('open');
        document.getElementById('checkoutModal').classList.remove('open');
        document.getElementById('wishlistDrawer').classList.remove('open');
        document.getElementById('wishlistBackdrop').classList.remove('open');
        document.getElementById('mobileNavDrawer').classList.remove('open');
        document.getElementById('mobileNavBackdrop').classList.remove('open');
        syncBodyScrollLock();
      }
    });
  };

  /* ------------------------------------------------------------------------
     12. BOOTSTRAP APPLICATION
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    initHeaderAndSearch();
    initHeroSlider();
    initTestimonialSlider();
    initCatalogControls();
    initQuickViewControls();
    initDrawers();
    initCheckout();
    initNewsletterAndReveal();

    renderCuratedShelves();
    renderCatalog();
    updateWishlistUI();
    updateCartUI();
  });
})();
