/**
 * IBT International Brands Trading — animations.js
 * Handles: CountUp, ScrollReveal, BrandFilter, FormStepper, StickyNav, MobileNav
 */

(function () {
  'use strict';

  /* ═══════════════════════════════════════════════
     1. STICKY NAV
  ═══════════════════════════════════════════════ */
  function initStickyNav() {
    const nav = document.getElementById('nav');
    if (!nav) return;
    let ticking = false;
    window.addEventListener('scroll', function () {
      if (!ticking) {
        requestAnimationFrame(function () {
          nav.classList.toggle('scrolled', window.scrollY > 80);
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  /* ═══════════════════════════════════════════════
     2. MOBILE NAV TOGGLE
  ═══════════════════════════════════════════════ */
  function initMobileNav() {
    const toggle = document.getElementById('mobileToggle');
    const links = document.getElementById('navLinks');
    if (!toggle || !links) return;
    toggle.addEventListener('click', function () {
      links.classList.toggle('open');
    });
    // Close on link click
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        links.classList.remove('open');
      });
    });
  }

  /* ═══════════════════════════════════════════════
     3. COUNT-UP ANIMATION
  ═══════════════════════════════════════════════ */
  function easeOutQuart(t) {
    return 1 - Math.pow(1 - t, 4);
  }

  function animateCounter(el, target, duration, suffix, format) {
    const start = performance.now();
    const startVal = 0;

    function frame(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutQuart(progress);
      const current = Math.round(startVal + eased * (target - startVal));

      if (format === 'year') {
        el.textContent = current;
      } else {
        el.textContent = current.toLocaleString('en') + (suffix || '');
      }

      if (progress < 1) {
        requestAnimationFrame(frame);
      } else {
        el.textContent = format === 'year'
          ? target
          : target.toLocaleString('en') + (suffix || '');
      }
    }
    requestAnimationFrame(frame);
  }

  function initCounters() {
    // Hero counter
    const heroCounter = document.getElementById('counterValue');
    if (heroCounter) {
      setTimeout(function () {
        animateCounter(heroCounter, 17000, 1800, '', '');
      }, 400);
    }

    // Retail chain counts (triggered on scroll)
    const chainCounts = document.querySelectorAll('.chain-count[data-target]');
    if (chainCounts.length) {
      const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseInt(el.dataset.target, 10);
            const suffix = el.dataset.suffix || '';
            animateCounter(el, target, 1200, suffix, '');
            observer.unobserve(el);
          }
        });
      }, { threshold: 0.3 });
      chainCounts.forEach(function (el) { observer.observe(el); });
    }

    // Stats grid numbers
    const statNumbers = document.querySelectorAll('.stat-number[data-target]');
    if (statNumbers.length) {
      const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseInt(el.dataset.target, 10);
            const suffix = el.dataset.suffix || '';
            const format = el.dataset.format || '';
            animateCounter(el, target, 1400, suffix, format);
            observer.unobserve(el);
          }
        });
      }, { threshold: 0.4 });
      statNumbers.forEach(function (el) { observer.observe(el); });
    }
  }

  /* ═══════════════════════════════════════════════
     4. SCROLL REVEAL
  ═══════════════════════════════════════════════ */
  function initScrollReveal() {
    const elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    });

    elements.forEach(function (el) { observer.observe(el); });
  }

  /* ═══════════════════════════════════════════════
     5. BRAND FILTER (brands.html)
  ═══════════════════════════════════════════════ */
  function initBrandFilter() {
    const brandsGrid = document.getElementById('brandsGrid');
    if (!brandsGrid) return;

    const filterGroups = document.querySelectorAll('[data-filter-group]');
    const cards = document.querySelectorAll('.brand-card-light');
    const countEl = document.getElementById('brandCount');
    const noResults = document.getElementById('noResults');

    // Active filters state
    const activeFilters = {
      origin: 'all',
      category: 'all',
      retail: 'all'
    };

    function applyFilters() {
      let visible = 0;
      cards.forEach(function (card) {
        const originOk = activeFilters.origin === 'all' ||
          card.dataset.origin === activeFilters.origin;
        const categoryOk = activeFilters.category === 'all' ||
          card.dataset.category === activeFilters.category;
        const retailOk = activeFilters.retail === 'all' ||
          (card.dataset.retail && card.dataset.retail.includes(activeFilters.retail));

        if (originOk && categoryOk && retailOk) {
          card.classList.remove('hidden');
          visible++;
        } else {
          card.classList.add('hidden');
        }
      });

      if (countEl) countEl.textContent = visible;
      if (noResults) {
        noResults.style.display = visible === 0 ? 'block' : 'none';
      }
    }

    filterGroups.forEach(function (group) {
      const groupName = group.dataset.filterGroup;
      const chips = group.querySelectorAll('.filter-chip');

      chips.forEach(function (chip) {
        chip.addEventListener('click', function () {
          chips.forEach(function (c) { c.classList.remove('active'); });
          chip.classList.add('active');
          activeFilters[groupName] = chip.dataset.value;
          applyFilters();
        });
      });
    });

    // Pre-filter from URL params (e.g., brands.html?origin=usa)
    const params = new URLSearchParams(window.location.search);
    ['origin', 'category', 'retail'].forEach(function (key) {
      if (params.has(key)) {
        activeFilters[key] = params.get(key);
        const group = document.querySelector('[data-filter-group="' + key + '"]');
        if (group) {
          const chip = group.querySelector('[data-value="' + params.get(key) + '"]');
          if (chip) {
            group.querySelectorAll('.filter-chip').forEach(function (c) { c.classList.remove('active'); });
            chip.classList.add('active');
          }
        }
      }
    });

    applyFilters();
  }

  /* ═══════════════════════════════════════════════
     6. CONTACT FORM STEPPER (contact.html)
  ═══════════════════════════════════════════════ */
  var currentInquiryType = null;
  var currentStep = 1;

  function updateStepIndicator(step) {
    for (var i = 1; i <= 3; i++) {
      var dot = document.getElementById('dot' + i);
      var line = document.getElementById('line' + (i));
      if (!dot) continue;
      dot.classList.remove('active', 'done');
      if (i < step) dot.classList.add('done');
      else if (i === step) dot.classList.add('active');
    }
    // Update lines
    var line1 = document.getElementById('line1');
    var line2 = document.getElementById('line2');
    if (line1) line1.classList.toggle('done', step > 1);
    if (line2) line2.classList.toggle('done', step > 2);
  }

  function showStep(stepId) {
    document.querySelectorAll('.form-step').forEach(function (s) {
      s.classList.remove('active');
    });
    var target = document.getElementById(stepId);
    if (target) {
      target.classList.add('active');
      target.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  window.nextStep = function (from) {
    if (from === 1) {
      // Validate type selection
      if (!currentInquiryType) {
        var err = document.getElementById('step1error');
        if (err) err.style.display = 'block';
        return;
      }
      currentStep = 2;
      updateStepIndicator(2);
      showStep('step2-' + currentInquiryType);
    } else if (from === 2) {
      currentStep = 3;
      updateStepIndicator(3);
      showStep('step3');
      // Set subject line based on type
      var subjectInput = document.getElementById('formSubject');
      if (subjectInput && currentInquiryType) {
        var labels = {
          retailer: 'New Retailer Inquiry — IBT Website',
          brand: 'New Brand Owner Inquiry — IBT Website',
          press: 'Press Inquiry — IBT Website',
          other: 'General Inquiry — IBT Website'
        };
        subjectInput.value = labels[currentInquiryType] || 'New Inquiry — IBT Website';
      }
    }
  };

  window.prevStep = function (from) {
    if (from === 2) {
      currentStep = 1;
      updateStepIndicator(1);
      showStep('step1');
    } else if (from === 3) {
      currentStep = 2;
      updateStepIndicator(2);
      showStep('step2-' + currentInquiryType);
    }
  };

  function initFormStepper() {
    var typeSelector = document.getElementById('typeSelector');
    if (!typeSelector) return;

    var typeBtns = typeSelector.querySelectorAll('.type-btn');
    var inquiryInput = document.getElementById('inquiryTypeInput');

    typeBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        typeBtns.forEach(function (b) { b.classList.remove('selected'); });
        btn.classList.add('selected');
        currentInquiryType = btn.dataset.type;
        if (inquiryInput) inquiryInput.value = currentInquiryType;
        var err = document.getElementById('step1error');
        if (err) err.style.display = 'none';
      });
    });

    // Form submission
    var form = document.getElementById('contactForm');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var data = new FormData(form);
        fetch(form.action, {
          method: 'POST',
          body: data,
          headers: { 'Accept': 'application/json' }
        }).then(function (response) {
          if (response.ok) {
            document.querySelectorAll('.form-step').forEach(function (s) {
              s.classList.remove('active');
            });
            var successStep = document.getElementById('step-success');
            if (successStep) successStep.classList.add('active');
            var indicator = document.getElementById('stepIndicator');
            if (indicator) indicator.style.display = 'none';
          } else {
            alert('Something went wrong. Please email us directly at info@ib-trading.pl');
          }
        }).catch(function () {
          alert('Network error. Please email us directly at info@ib-trading.pl');
        });
      });
    }
  }

  /* ═══════════════════════════════════════════════
     7. SMOOTH SCROLL FOR ANCHOR LINKS
  ═══════════════════════════════════════════════ */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        var target = document.querySelector(this.getAttribute('href'));
        if (target) {
          e.preventDefault();
          var navHeight = 68;
          var top = target.getBoundingClientRect().top + window.scrollY - navHeight - 16;
          window.scrollTo({ top: top, behavior: 'smooth' });
        }
      });
    });
  }

  /* ═══════════════════════════════════════════════
     8. ACTIVE NAV LINK (current page)
  ═══════════════════════════════════════════════ */
  function initActiveNav() {
    var path = window.location.pathname;
    var filename = path.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(function (a) {
      var href = a.getAttribute('href');
      if (href === filename || (filename === '' && href === 'index.html')) {
        a.classList.add('active');
      }
    });
  }

  /* ═══════════════════════════════════════════════
     9. TICKER PAUSE ON HOVER (CSS animation only, JS fallback)
  ═══════════════════════════════════════════════ */
  function initTicker() {
    var track = document.getElementById('tickerTrack');
    if (!track) return;
    track.addEventListener('mouseenter', function () {
      track.style.animationPlayState = 'paused';
    });
    track.addEventListener('mouseleave', function () {
      track.style.animationPlayState = 'running';
    });
  }

  /* ═══════════════════════════════════════════════
     10. QUERY PARAM PRE-FILL (brand inquiry from brands page)
  ═══════════════════════════════════════════════ */
  function initQueryPrefill() {
    var params = new URLSearchParams(window.location.search);
    var brand = params.get('brand');
    if (brand) {
      var brandInput = document.getElementById('b-brand');
      if (brandInput) {
        brandInput.value = brand.replace(/-/g, ' ').replace(/\b\w/g, function (c) { return c.toUpperCase(); });
      }
      // Auto-select brand type
      var brandBtn = document.querySelector('.type-btn[data-type="brand"]');
      if (brandBtn) {
        brandBtn.click();
      }
    }
  }

  /* ═══════════════════════════════════════════════
     INIT ALL
  ═══════════════════════════════════════════════ */
  document.addEventListener('DOMContentLoaded', function () {
    initStickyNav();
    initMobileNav();
    initCounters();
    initScrollReveal();
    initBrandFilter();
    initFormStepper();
    initSmoothScroll();
    initActiveNav();
    initTicker();
    initQueryPrefill();
  });

})();
