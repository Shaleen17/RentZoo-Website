/* ============================================
   RENTZOO — JavaScript
   ============================================ */

// ============================
// PWA Service Worker
// ============================
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js')
      .then(reg => console.log('[PWA] SW registered:', reg.scope))
      .catch(err => console.warn('[PWA] SW failed:', err));
  });
}

document.addEventListener('DOMContentLoaded', () => {

  // ============================
  // MOBILE NAVIGATION
  // ============================
  const hamburger  = document.getElementById('hamburger');
  const navLinks   = document.getElementById('navLinks');
  const navOverlay = document.getElementById('navOverlay');

  function isMenuOpen() {
    return navLinks && navLinks.classList.contains('open');
  }

  function closeMenu() {
    if (!hamburger || !navLinks) return;
    hamburger.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
    navLinks.classList.remove('open');
    if (navOverlay) navOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  function openMenu() {
    if (!hamburger || !navLinks) return;
    hamburger.classList.add('active');
    hamburger.setAttribute('aria-expanded', 'true');
    navLinks.classList.add('open');
    if (navOverlay) navOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  if (hamburger && navLinks) {
    // Toggle on hamburger click
    hamburger.addEventListener('click', () => {
      isMenuOpen() ? closeMenu() : openMenu();
    });

    // Close on nav link clicks
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        // Always close menu when any link is clicked on mobile
        if (window.innerWidth < 900) closeMenu();
      });
    });

    // Close on overlay click
    if (navOverlay) {
      navOverlay.addEventListener('click', closeMenu);
    }

    // Close on Escape key
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && isMenuOpen()) closeMenu();
    });

    // Close menu on resize to desktop
    window.addEventListener('resize', () => {
      if (window.innerWidth >= 900 && isMenuOpen()) closeMenu();
    });
  }

  // ============================
  // SCROLL REVEAL
  // ============================
  const revealElements = document.querySelectorAll('.reveal');
  if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    revealElements.forEach(el => revealObserver.observe(el));
  }

  // ============================
  // SMOOTH SCROLL FOR ANCHORS
  // ============================
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const href = link.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const navH = document.querySelector('.navbar')?.offsetHeight || 70;
        window.scrollTo({
          top: target.getBoundingClientRect().top + window.pageYOffset - navH,
          behavior: 'smooth',
        });
      }
    });
  });

  // ============================
  // FAQ ACCORDION
  // ============================
  const faqHeaders = document.querySelectorAll('.faq-item-header, .faq-q');
  faqHeaders.forEach(item => {
    item.addEventListener('click', () => {
      const parent = item.closest('.faq-item');
      const isActive = parent.classList.contains('active');
      // Close all
      document.querySelectorAll('.faq-item').forEach(faq => faq.classList.remove('active'));
      // Open clicked (if was not active)
      if (!isActive) parent.classList.add('active');
    });
  });

  // ============================
  // CONTACT FORM → WHATSAPP
  // ============================
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      const name    = document.getElementById('name')?.value    || '';
      const email   = document.getElementById('email')?.value   || '';
      const inquiry = document.getElementById('inquiry')?.value || '';
      const message = document.getElementById('message')?.value || '';
      const text = `Hi Rentzoo!\n\nI filled out the contact form:\n- Name: ${name}\n- Email: ${email}\n- Inquiry: ${inquiry}\n\nMessage:\n${message}`;
      window.open(`https://wa.me/917013708828?text=${encodeURIComponent(text)}`, '_blank');
      contactForm.reset();
    });
  }

  // ============================
  // ROI EARNINGS CALCULATOR
  // ============================
  const roiEquipment = document.getElementById('roiEquipment');
  const roiDays      = document.getElementById('roiDays');
  const roiDaysValue = document.getElementById('roiDaysValue');
  const roiAmount    = document.getElementById('roiAmount');

  function updateROI() {
    if (!roiEquipment || !roiDays) return;
    const rate  = parseInt(roiEquipment.value, 10);
    const days  = parseInt(roiDays.value, 10);
    const total = rate * days;
    if (roiDaysValue) roiDaysValue.textContent = days;
    if (roiAmount)    roiAmount.textContent    = '₹' + total.toLocaleString('en-IN');
  }

  if (roiEquipment) roiEquipment.addEventListener('change', updateROI);
  if (roiDays)      roiDays.addEventListener('input', updateROI);

  // ============================
  // NAVBAR SCROLL SHADOW
  // ============================
  const navbar = document.getElementById('navbar');
  if (navbar) {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.10)';
      } else {
        navbar.style.boxShadow = '0 1px 12px rgba(0,0,0,0.06)';
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
  }

  // ============================
  // WHATSAPP MODAL — CLOSE ON BACKDROP
  // ============================
  const waModal = document.getElementById('waIntentModal');
  if (waModal) {
    waModal.addEventListener('click', e => {
      if (e.target === waModal) waModal.classList.remove('active');
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') waModal.classList.remove('active');
    });
  }

});

// ============================
// DUAL FLOWCHART TABS
// ============================
function switchFlow(type) {
  const tabContractor  = document.getElementById('tabContractor');
  const tabOwner       = document.getElementById('tabOwner');
  const flowContractor = document.getElementById('flowContractor');
  const flowOwner      = document.getElementById('flowOwner');
  const indicator      = document.getElementById('flowIndicator');
  if (!tabContractor || !tabOwner || !flowContractor || !flowOwner) return;

  if (type === 'contractor') {
    tabContractor.classList.add('active');
    tabOwner.classList.remove('active');
    flowContractor.classList.add('active');
    flowOwner.classList.remove('active');
    if (indicator) indicator.style.transform = 'translateX(0)';
  } else {
    tabOwner.classList.add('active');
    tabContractor.classList.remove('active');
    flowOwner.classList.add('active');
    flowContractor.classList.remove('active');
    if (indicator) indicator.style.transform = 'translateX(100%)';
  }
}

// ============================
// CATALOG TOGGLE (Rent / Earn)
// ============================
function toggleCatalogMode() {
  const toggle   = document.getElementById('catalogToggle');
  const section  = document.getElementById('catalogSection');
  const labelRent = document.getElementById('labelRent');
  const labelEarn = document.getElementById('labelEarn');
  if (!toggle || !section) return;

  const isEarn = toggle.classList.toggle('earn-mode');
  section.classList.toggle('catalog-earn-mode', isEarn);
  if (labelRent && labelEarn) {
    labelRent.classList.toggle('active', !isEarn);
    labelEarn.classList.toggle('active', isEarn);
  }
}
