/**
 * Jaynaan Beauty Saloon - Main Theme JavaScript
 * Interactive controllers: Mobile Drawer, Sliders, Modals, Package Builder, Quiz, FAQs, Lightbox
 */

document.addEventListener('DOMContentLoaded', function () {
  'use strict';

  // 1. Sticky Header
  const siteHeader = document.querySelector('.site-header');
  if (siteHeader) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 40) {
        siteHeader.classList.add('scrolled');
      } else {
        siteHeader.classList.remove('scrolled');
      }
    }, { passive: true });
  }

  // 2. Mobile Menu Drawer
  const mobileToggle = document.querySelector('.mobile-menu-toggle');
  const mobileDrawer = document.querySelector('.mobile-drawer');
  const mobileOverlay = document.querySelector('.mobile-drawer-overlay');
  const mobileClose = document.querySelector('.mobile-drawer-close');

  function openMobileMenu() {
    if (mobileDrawer) mobileDrawer.classList.add('open');
    if (mobileOverlay) mobileOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileMenu() {
    if (mobileDrawer) mobileDrawer.classList.remove('open');
    if (mobileOverlay) mobileOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (mobileToggle) mobileToggle.addEventListener('click', openMobileMenu);
  if (mobileClose) mobileClose.addEventListener('click', closeMobileMenu);
  if (mobileOverlay) mobileOverlay.addEventListener('click', closeMobileMenu);

  // Close mobile drawer when a link is clicked
  const mobileLinks = document.querySelectorAll('.mobile-nav-menu a');
  mobileLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  // 3. Appointment Modal Handling
  const appointmentModal = document.getElementById('appointment-modal');
  const modalCloseBtns = document.querySelectorAll('.modal-close-trigger');
  const bookTriggers = document.querySelectorAll('.open-booking-modal');
  const modalServiceInput = document.getElementById('modal-service-name');
  const modalCategoryInput = document.getElementById('modal-service-category');

  function openAppointmentModal(serviceTitle = '', category = '') {
    if (!appointmentModal) return;
    if (modalServiceInput && serviceTitle) {
      modalServiceInput.value = serviceTitle;
    }
    if (modalCategoryInput && category) {
      modalCategoryInput.value = category;
    }
    appointmentModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeAppointmentModal() {
    if (!appointmentModal) return;
    appointmentModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  bookTriggers.forEach(btn => {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      const service = this.getAttribute('data-service') || '';
      const cat = this.getAttribute('data-category') || '';
      openAppointmentModal(service, cat);
    });
  });

  modalCloseBtns.forEach(btn => {
    btn.addEventListener('click', closeAppointmentModal);
  });

  if (appointmentModal) {
    appointmentModal.addEventListener('click', function (e) {
      if (e.target === appointmentModal) {
        closeAppointmentModal();
      }
    });
  }

  // Appointment Form Submission -> WhatsApp or Notice
  const appointmentForm = document.getElementById('jaynaan-appointment-form');
  if (appointmentForm) {
    appointmentForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = document.getElementById('form-name')?.value || '';
      const phone = document.getElementById('form-phone')?.value || '';
      const date = document.getElementById('form-date')?.value || '';
      const time = document.getElementById('form-time')?.value || '';
      const service = document.getElementById('form-service')?.value || modalServiceInput?.value || 'General Consultation';
      const notes = document.getElementById('form-notes')?.value || '';

      const waPhone = (window.jaynaanData && window.jaynaanData.whatsapp) || '923092187036';
      
      const message = `*NEW APPOINTMENT REQUEST*\n\n` +
        `*Client:* ${name}\n` +
        `*Phone:* ${phone}\n` +
        `*Service:* ${service}\n` +
        `*Preferred Date:* ${date}\n` +
        `*Preferred Time:* ${time}\n` +
        (notes ? `*Notes:* ${notes}\n` : '') +
        `\n_Sent via Jaynaan Beauty Saloon Website_`;

      const waUrl = `https://wa.me/${waPhone}?text=${encodeURIComponent(message)}`;
      
      const responseArea = document.getElementById('form-response-notice');
      if (responseArea) {
        responseArea.innerHTML = `<div style="background: rgba(212,175,55,0.15); border: 1px solid #d4af37; color: #f5ecd2; padding: 14px; border-radius: 10px; margin-top: 15px; text-align: center;">` +
          `<strong style="color:#d4af37; display:block; margin-bottom:4px;">Request Received!</strong>` +
          `Your appointment request will be confirmed by the salon. Opening WhatsApp to connect with reception...</div>`;
      }

      setTimeout(() => {
        window.open(waUrl, '_blank');
      }, 700);
    });
  }

  // 4. Interactive Before / After Comparison Slider
  const baContainers = document.querySelectorAll('.before-after-wrapper');
  baContainers.forEach(container => {
    const handle = container.querySelector('.ba-handle');
    const beforeImgWrapper = container.querySelector('.ba-image-before');
    let isDragging = false;

    if (!handle || !beforeImgWrapper) return;

    function setSliderPosition(x) {
      const rect = container.getBoundingClientRect();
      let pos = (x - rect.left) / rect.width;
      if (pos < 0.05) pos = 0.05;
      if (pos > 0.95) pos = 0.95;
      const percentage = pos * 100;
      handle.style.left = `${percentage}%`;
      beforeImgWrapper.style.width = `${percentage}%`;
    }

    // Touch & Mouse events
    function onStart(e) {
      isDragging = true;
      e.preventDefault();
    }

    function onEnd() {
      isDragging = false;
    }

    function onMove(e) {
      if (!isDragging) return;
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      setSliderPosition(clientX);
    }

    handle.addEventListener('mousedown', onStart);
    window.addEventListener('mouseup', onEnd);
    window.addEventListener('mousemove', onMove);

    handle.addEventListener('touchstart', onStart, { passive: false });
    window.addEventListener('touchend', onEnd);
    window.addEventListener('touchmove', onMove, { passive: false });
  });

  // 5. FAQ Accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    if (questionBtn) {
      questionBtn.addEventListener('click', function () {
        const isActive = item.classList.contains('active');
        // Close others
        faqItems.forEach(other => other.classList.remove('active'));
        if (!isActive) {
          item.classList.add('active');
        }
      });
    }
  });

  // 6. Gallery Filter & Lightbox
  const filterBtns = document.querySelectorAll('.gallery-filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-grid-item');
  const lightbox = document.getElementById('gallery-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', function () {
      filterBtns.forEach(b => {
        b.classList.remove('gold-gradient-bg');
        b.classList.add('gold-outline-btn');
      });
      this.classList.remove('gold-outline-btn');
      this.classList.add('gold-gradient-bg');

      const filter = this.getAttribute('data-filter') || 'all';
      galleryItems.forEach(item => {
        const category = item.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  galleryItems.forEach(item => {
    item.addEventListener('click', function (e) {
      e.preventDefault();
      const img = this.querySelector('img');
      const title = this.getAttribute('data-title') || (img ? img.alt : '');
      if (lightbox && lightboxImg && img) {
        lightboxImg.src = img.src;
        if (lightboxCaption) lightboxCaption.textContent = title;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  function closeLightbox() {
    if (lightbox) {
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }

  // 7. Interactive Custom Package Builder
  const builderCheckboxes = document.querySelectorAll('.package-builder-item-input');
  const builderTotalEl = document.getElementById('builder-total-price');
  const builderDiscountEl = document.getElementById('builder-discount-price');
  const builderBookBtn = document.getElementById('builder-whatsapp-btn');

  function updatePackageBuilder() {
    if (!builderCheckboxes.length || !builderTotalEl) return;
    let originalTotal = 0;
    let selectedServices = [];

    builderCheckboxes.forEach(cb => {
      const parentRow = cb.closest('.builder-service-item');
      if (cb.checked) {
        if (parentRow) parentRow.classList.add('selected');
        const price = parseInt(cb.getAttribute('data-price') || '0', 10);
        originalTotal += price;
        selectedServices.push(cb.getAttribute('data-title') || 'Service');
      } else {
        if (parentRow) parentRow.classList.remove('selected');
      }
    });

    // 15% discount for custom bundle if 2 or more selected
    const discountRate = selectedServices.length >= 2 ? 0.15 : 0;
    const finalPrice = Math.round(originalTotal * (1 - discountRate));
    const savings = originalTotal - finalPrice;

    builderTotalEl.textContent = `Rs. ${finalPrice.toLocaleString()}`;
    if (builderDiscountEl) {
      if (savings > 0) {
        builderDiscountEl.textContent = `(You save Rs. ${savings.toLocaleString()} - 15% Combo Discount!)`;
        builderDiscountEl.style.display = 'block';
      } else {
        builderDiscountEl.style.display = 'none';
      }
    }

    if (builderBookBtn) {
      const waPhone = (window.jaynaanData && window.jaynaanData.whatsapp) || '923092187036';
      const text = `Hello Jaynaan Beauty Saloon, I want to book a Custom Package:\n` +
        selectedServices.map(s => `• ${s}`).join('\n') +
        `\n\nTotal Combo Price: Rs. ${finalPrice.toLocaleString()}`;
      builderBookBtn.href = `https://wa.me/${waPhone}?text=${encodeURIComponent(text)}`;
    }
  }

  builderCheckboxes.forEach(cb => {
    cb.addEventListener('change', updatePackageBuilder);
  });
  updatePackageBuilder();

  // 8. Treatment Finder Quiz
  const quizCards = document.querySelectorAll('.quiz-option-card');
  const quizResultBox = document.getElementById('quiz-result-box');
  const quizResultTitle = document.getElementById('quiz-result-title');
  const quizResultDesc = document.getElementById('quiz-result-desc');
  const quizResultPrice = document.getElementById('quiz-result-price');
  const quizResultBtn = document.getElementById('quiz-result-book-btn');

  quizCards.forEach(card => {
    card.addEventListener('click', function () {
      quizCards.forEach(c => c.classList.remove('selected'));
      this.classList.add('selected');

      const recommendation = this.getAttribute('data-recommendation') || '';
      const desc = this.getAttribute('data-desc') || '';
      const price = this.getAttribute('data-price') || '';

      if (quizResultBox) {
        if (quizResultTitle) quizResultTitle.textContent = recommendation;
        if (quizResultDesc) quizResultDesc.textContent = desc;
        if (quizResultPrice) quizResultPrice.textContent = price;
        quizResultBox.style.display = 'block';

        if (quizResultBtn) {
          const waPhone = (window.jaynaanData && window.jaynaanData.whatsapp) || '923092187036';
          const text = `Hi Jaynaan Salon, my beauty quiz recommended: *${recommendation}* (${price}). I'd like to book an appointment!`;
          quizResultBtn.href = `https://wa.me/${waPhone}?text=${encodeURIComponent(text)}`;
        }
      }
    });
  });

  // 9. Scroll Reveal Animations
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealElements.forEach(el => observer.observe(el));
  } else {
    // If reduced motion or no observer, display immediately
    document.querySelectorAll('.reveal-on-scroll').forEach(el => el.classList.add('revealed'));
  }

  // Keyboard accessibility (Esc to close modals)
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeAppointmentModal();
      closeLightbox();
      closeMobileMenu();
    }
  });
});
