// DerMech Solution - Shared JavaScript

(function() {
  'use strict';

  const sharedTranslations = {
    en: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      industries: 'Industries',
      standards: 'Standards',
      resources: 'Resources',
      contact: 'Contact',
      legal: 'Legal',
      legalNotice: 'Legal Notice',
      privacy: 'Privacy Policy',
      terms: 'Terms & Conditions',
      cookies: 'Cookie Policy',
      faq: 'FAQ',
      copyright: '© 2024 DerMech Solution. All rights reserved.'
    },
    de: {
      home: 'Startseite',
      about: 'Über uns',
      services: 'Leistungen',
      industries: 'Branchen',
      standards: 'Normen',
      resources: 'Ressourcen',
      contact: 'Kontakt',
      legal: 'Rechtliches',
      legalNotice: 'Impressum',
      privacy: 'Datenschutzerklärung',
      terms: 'AGB',
      cookies: 'Cookie-Richtlinie',
      faq: 'FAQ',
      copyright: '© 2024 DerMech Solution. Alle Rechte vorbehalten.'
    },
    zh: {
      home: '首頁',
      about: '關於我們',
      services: '服務項目',
      industries: '服務產業',
      standards: '工程標準',
      resources: '資源中心',
      contact: '聯絡我們',
      legal: '法律',
      legalNotice: '法律聲明',
      privacy: '隱私權政策',
      terms: '條款與條件',
      cookies: 'Cookie 政策',
      faq: '常見問題',
      copyright: '© 2024 德機智造 版權所有'
    }
  };

  function renderSharedChrome() {
    const header = document.getElementById('site-header');
    if (header) {
      header.innerHTML = `
        <nav class="navbar" aria-label="Primary navigation">
          <div class="nav-container">
            <a href="index.html" class="nav-brand">
              <img src="assets/img/0A824CF5-811C-43F0-B132-735D2DDA64D2.jpg" alt="DerMech Solution Logo" class="nav-logo">
              <span class="nav-brand-text">DerMech Solution</span>
            </a>
            <ul class="nav-links" id="navLinks">
              <li><a href="index.html" data-i18n="home">Home</a></li>
              <li><a href="about.html" data-i18n="about">About</a></li>
              <li><a href="services.html" data-i18n="services">Services</a></li>
              <li><a href="industries.html" data-i18n="industries">Industries</a></li>
              <li><a href="standards.html" data-i18n="standards">Standards</a></li>
              <li><a href="resources.html" data-i18n="resources">Resources</a></li>
              <li><a href="contact.html" data-i18n="contact">Contact</a></li>
              <li class="nav-lang-mobile"><button id="langToggleMobile" class="btn-lang btn-lang-mobile" type="button">EN | DE | 中</button></li>
            </ul>
            <div class="nav-right">
              <button class="lang-toggle btn-lang btn-lang-desktop" id="langToggle" type="button" aria-label="Change language">EN | DE | 中</button>
              <button id="navHamburger" class="nav-hamburger" aria-label="Toggle navigation" aria-expanded="false" aria-controls="navLinks" type="button">
                <span></span><span></span><span></span>
              </button>
            </div>
          </div>
        </nav>
      `;
    }

    const footer = document.getElementById('site-footer');
    if (footer) {
      footer.innerHTML = `
        <div class="container">
          <div class="footer-grid">
            <div>
              <p class="footer-brand">DerMech Solution</p>
              <p data-en="Engineering Beyond Boundaries" data-de="Ingenieurskunst ohne Grenzen" data-zh="超越邊界的工程力量">Engineering Beyond Boundaries</p>
              <p class="footer-tagline" data-en="Swiss-Based Engineering × Industrial Innovation" data-de="Schweizer Engineering × Industrielle Innovation" data-zh="瑞士工程 × 工業創新">Swiss-Based Engineering × Industrial Innovation</p>
            </div>
            <nav aria-label="Footer navigation">
              <ul class="footer-links">
                <li><a href="index.html" data-i18n="home">Home</a></li>
                <li><a href="about.html" data-i18n="about">About</a></li>
                <li><a href="services.html" data-i18n="services">Services</a></li>
                <li><a href="industries.html" data-i18n="industries">Industries</a></li>
                <li><a href="standards.html" data-i18n="standards">Standards</a></li>
                <li><a href="resources.html" data-i18n="resources">Resources</a></li>
                <li><a href="contact.html" data-i18n="contact">Contact</a></li>
              </ul>
            </nav>
            <div>
              <p class="caption" data-i18n="legal">LEGAL</p>
              <ul style="list-style: none; margin-top: 1rem;">
                <li><a href="legal.html" data-i18n="legalNotice">Legal Notice</a></li>
                <li><a href="privacy.html" data-i18n="privacy">Privacy Policy</a></li>
                <li><a href="terms.html" data-i18n="terms">Terms &amp; Conditions</a></li>
                <li><a href="cookies.html" data-i18n="cookies">Cookie Policy</a></li>
                <li><a href="faq.html" data-i18n="faq">FAQ</a></li>
              </ul>
            </div>
          </div>
          <div class="copyright" data-i18n="copyright">© 2024 DerMech Solution. All rights reserved.</div>
        </div>
      `;
    }
  }

  // ============================================
  // 1. STICKY NAV SCROLL EFFECT
  // ============================================
  function initStickyNav() {
    const nav = document.querySelector('nav');
    if (!nav) return;

    window.addEventListener('scroll', function() {
      if (window.scrollY > 60) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    }, { passive: true });
  }

  // ============================================
  // 2. LANGUAGE TOGGLE
  // ============================================
  function initLanguageToggle() {
    const toggle = document.getElementById('langToggle');
    const toggleMobile = document.getElementById('langToggleMobile');
    const html = document.documentElement;

    if (!toggle) return;

    // Load saved preference
    const savedLang = localStorage.getItem('dermech-lang') || 'en';
    setLanguage(savedLang);

    toggle.addEventListener('click', function() {
      const currentLang = html.classList.contains('lang-zh') ? 'zh' : (html.classList.contains('lang-de') ? 'de' : 'en');
      const newLang = currentLang === 'en' ? 'de' : (currentLang === 'de' ? 'zh' : 'en');
      setLanguage(newLang);
      localStorage.setItem('dermech-lang', newLang);
    });

    if (toggleMobile) {
      toggleMobile.addEventListener('click', function() {
        const currentLang = html.classList.contains('lang-zh') ? 'zh' : (html.classList.contains('lang-de') ? 'de' : 'en');
        const newLang = currentLang === 'en' ? 'de' : (currentLang === 'de' ? 'zh' : 'en');
        setLanguage(newLang);
        localStorage.setItem('dermech-lang', newLang);
      });
    }

    function setLanguage(lang) {
      html.classList.remove('lang-zh', 'lang-de');
      html.classList.toggle('lang-zh', lang === 'zh');
      html.classList.toggle('lang-de', lang === 'de');

      // Update button text
      const buttonTexts = {
        'en': 'EN | DE | 中',
        'de': 'EN | DE | 中',
        'zh': 'EN | DE | 中'
      };
      toggle.textContent = buttonTexts[lang];

      if (toggleMobile) {
        toggleMobile.textContent = buttonTexts[lang];
      }

      document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        if (sharedTranslations[lang] && sharedTranslations[lang][key]) {
          el.textContent = sharedTranslations[lang][key];
        }
      });

      // Swap all trilingual text nodes
      document.querySelectorAll('[data-en][data-de][data-zh]').forEach(el => {
        let text;
        if (lang === 'zh') text = el.dataset.zh;
        else if (lang === 'de') text = el.dataset.de;
        else text = el.dataset.en;
        
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT') {
          if (el.placeholder !== undefined) {
            el.placeholder = text;
          }
        } else if (el.tagName === 'OPTION') {
          el.textContent = text;
        } else {
          el.textContent = text;
        }
      });

      // Update lang attribute for accessibility
      html.setAttribute('lang', lang === 'zh' ? 'zh-Hant' : lang);
    }
  }

  // ============================================
  // 3. ACTIVE NAV LINK
  // ============================================
  function initActiveNav() {
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-links a');

    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href === currentPath || (currentPath === '/' && href === 'index.html') || (currentPath.endsWith('/') && href === 'index.html')) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  // ============================================
  // 4. SCROLL REVEAL (IntersectionObserver)
  // ============================================
  function initScrollReveal() {
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    document.querySelectorAll('.reveal').forEach(el => {
      observer.observe(el);
    });
  }

  // ============================================
  // 5. DYNAMIC NAV HEIGHT
  // ============================================
  function initDynamicNavHeight() {
    const nav = document.querySelector('nav');
    const navLinks = document.querySelector('.nav-links');
    
    if (!nav) return;
    
    function updateNavHeight() {
      const navHeight = nav.offsetHeight;
      document.body.style.paddingTop = navHeight + 'px';
      if (navLinks) {
        navLinks.style.top = navHeight + 'px';
      }
    }
    
    updateNavHeight();
    window.addEventListener('resize', updateNavHeight);
    window.addEventListener('orientationchange', function() {
      setTimeout(updateNavHeight, 100);
    });
  }

  // ============================================
  // 5. MOBILE NAV TOGGLE
  // ============================================
  function initMobileMenu() {
    const hamburger = document.getElementById('navHamburger');
    const navLinks = document.querySelector('.nav-links');

    if (!hamburger || !navLinks) return;

    const setMenuState = (open) => {
      navLinks.classList.toggle('open', open);
      hamburger.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    };

    hamburger.addEventListener('click', function() {
      setMenuState(!navLinks.classList.contains('open'));
    });

    // Close on link click
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', function() {
        setMenuState(false);
      });
    });

    // Close on escape key
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && navLinks.classList.contains('open')) {
        setMenuState(false);
        hamburger.focus();
      }
    });
  }

  // ============================================
  // 6. CONTACT FORM VALIDATION
  // ============================================
  function initContactForm() {
    const form = document.querySelector('#contact-form');
    if (!form) return;

    form.addEventListener('submit', function(e) {
      e.preventDefault();

      // Clear previous errors
      form.querySelectorAll('.form-error').forEach(el => el.remove());
      form.querySelectorAll('.form-group').forEach(el => el.classList.remove('has-error'));

      // Validate
      let hasError = false;
      const requiredFields = form.querySelectorAll('[required]');
      const language = localStorage.getItem('dermech-lang') || 'en';

      requiredFields.forEach(field => {
        if (!field.value.trim()) {
          showError(field, language === 'de'
            ? 'Dieses Feld ist erforderlich'
            : (language === 'zh' ? '此欄位為必填' : 'This field is required'));
          hasError = true;
        }
        // Email validation
        if (field.type === 'email' && field.value.trim()) {
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailRegex.test(field.value.trim())) {
            showError(field, language === 'de'
              ? 'Bitte geben Sie eine gültige E-Mail-Adresse ein'
              : (language === 'zh' ? '請輸入有效的電子郵件地址' : 'Please enter a valid email address'));
            hasError = true;
          }
        }
      });

      if (hasError) return;

      const feedback = document.getElementById('form-feedback');
      const submitButton = document.getElementById('send-btn');
      const formData = new FormData(form);
      submitButton.disabled = true;
      submitButton.textContent = language === 'de' ? 'Wird gesendet...' : (language === 'zh' ? '傳送中...' : 'Sending...');
      feedback.style.display = 'none';

      fetch('mail.php', {
        method: 'POST',
        body: formData
      })
      .then(response => response.json().then(data => ({ ok: response.ok, data })))
      .then(result => {
        if (!result.ok || !result.data.success) {
          throw new Error(result.data.message || 'Failed to send');
        }
        feedback.style.display = 'block';
        feedback.style.color = 'var(--color-accent)';
        feedback.style.border = '1px solid var(--color-accent)';
        feedback.textContent = language === 'de'
          ? 'Nachricht erfolgreich gesendet. Die Antwortvereinbarung wird abgestimmt.'
          : (language === 'zh'
            ? '訊息已成功送出。回覆安排將另行確認。'
            : 'Message sent successfully. Your response arrangements will be confirmed.');
        feedback.setAttribute('role', 'status');
        feedback.setAttribute('aria-live', 'polite');
        form.reset();
        submitButton.textContent = language === 'de' ? 'Nachricht gesendet' : (language === 'zh' ? '訊息已送出' : 'Message Sent');
      })
      .catch(() => {
        feedback.style.display = 'block';
        feedback.style.color = 'var(--color-error, #ff4444)';
        feedback.style.border = '1px solid var(--color-error, #ff4444)';
        feedback.textContent = language === 'de'
          ? 'Versand fehlgeschlagen. Bitte schreiben Sie direkt an info@dermech-etc.com'
          : (language === 'zh'
            ? '傳送失敗。請直接寄信至 info@dermech-etc.com'
            : 'Failed to send. Please email us directly at info@dermech-etc.com');
        feedback.setAttribute('role', 'alert');
        feedback.setAttribute('aria-live', 'assertive');
        submitButton.disabled = false;
        submitButton.textContent = language === 'de' ? 'Nachricht senden' : (language === 'zh' ? '送出訊息' : 'Send Message');
      });
    });

    function showError(field, message) {
      const formGroup = field.closest('.form-group');
      formGroup.classList.add('has-error');
      const errorEl = document.createElement('div');
      errorEl.className = 'form-error';
      errorEl.style.cssText = 'color: #EF4444; font-size: 0.8125rem; margin-top: 0.5rem; font-family: var(--font-mono);';
      errorEl.textContent = message;
      formGroup.appendChild(errorEl);
    }
  }

  // ============================================
  // INIT ALL
  // ============================================
  document.addEventListener('DOMContentLoaded', function() {
    renderSharedChrome();
    initStickyNav();
    initLanguageToggle();
    initActiveNav();
    initScrollReveal();
    initDynamicNavHeight();
    initMobileMenu();
    initContactForm();
  });
})();