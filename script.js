/**
 * WEBBIRD GROUPS - CORE JAVASCRIPT
 * Antigravity Canvas Particles, Magnetic Buttons, 3D Tilt, Bento Spotlight,
 * Scroll-Triggered Counter, Case Study Slider & Interactive Calculator
 */

(function () {
  'use strict';

  // Check if user prefers reduced motion
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ==========================================================================
     1. Antigravity Canvas Particle Simulation
     ========================================================================== */
  const canvas = document.getElementById('antigravity-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let particles = [];
    let animationFrameId = null;
    let mouse = { x: -1000, y: -1000, radius: 140 };

    // Geometry types: circle, triangle, ring, diamond
    const PARTICLE_TYPES = ['circle', 'ring', 'triangle', 'diamond'];

    function resizeCanvas() {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
    }

    class AntigravityParticle {
      constructor() {
        this.reset(true);
      }

      reset(initial = false) {
        this.x = Math.random() * width;
        this.y = initial ? Math.random() * height : height + 20 + Math.random() * 40;
        this.size = Math.random() * 3.5 + 1.2;
        // Upward floating velocity (anti-gravity)
        this.vy = -(Math.random() * 0.45 + 0.18);
        this.vx = (Math.random() - 0.5) * 0.25;
        this.baseVx = this.vx;
        this.baseVy = this.vy;
        this.type = PARTICLE_TYPES[Math.floor(Math.random() * PARTICLE_TYPES.length)];
        this.opacity = Math.random() * 0.45 + 0.12;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.02;
        const rand = Math.random();
        this.colorType = rand < 0.45 ? 'cyan' : (rand < 0.8 ? 'magenta' : 'gold');
        this.sinOffset = Math.random() * Math.PI * 2;
      }

      update() {
        // Floating oscillation
        this.sinOffset += 0.015;
        this.x += this.vx + Math.sin(this.sinOffset) * 0.35;
        this.y += this.vy;
        this.rotation += this.rotationSpeed;

        // Subtle reaction to mouse pointer
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          const angle = Math.atan2(dy, dx);
          // Gentle deflection away from cursor and upward buoyant kick
          this.x -= Math.cos(angle) * force * 1.5;
          this.y -= (Math.sin(angle) * force * 1.5 + force * 1.2);
        } else {
          // Smooth return to base velocity
          this.vx += (this.baseVx - this.vx) * 0.05;
          this.vy += (this.baseVy - this.vy) * 0.05;
        }

        // Loop around when exiting top
        if (this.y < -20 || this.x < -30 || this.x > width + 30) {
          this.reset(false);
        }
      }

      draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.globalAlpha = this.opacity;

        let fillStyle = '#00D2FF';
        let strokeStyle = '#00B4D8';
        if (this.colorType === 'magenta') {
          fillStyle = '#FF4D9E';
          strokeStyle = '#FF2A85';
        } else if (this.colorType === 'gold') {
          fillStyle = '#FBBF24';
          strokeStyle = '#E5A93B';
        }

        ctx.fillStyle = fillStyle;
        ctx.strokeStyle = strokeStyle;
        ctx.lineWidth = 1;

        if (this.type === 'circle') {
          ctx.beginPath();
          ctx.arc(0, 0, this.size, 0, Math.PI * 2);
          ctx.fill();
        } else if (this.type === 'ring') {
          ctx.beginPath();
          ctx.arc(0, 0, this.size * 1.3, 0, Math.PI * 2);
          ctx.stroke();
        } else if (this.type === 'triangle') {
          ctx.beginPath();
          const s = this.size * 1.4;
          ctx.moveTo(0, -s);
          ctx.lineTo(s, s * 0.8);
          ctx.lineTo(-s, s * 0.8);
          ctx.closePath();
          ctx.fill();
        } else if (this.type === 'diamond') {
          ctx.beginPath();
          const d = this.size * 1.2;
          ctx.moveTo(0, -d);
          ctx.lineTo(d, 0);
          ctx.lineTo(0, d);
          ctx.lineTo(-d, 0);
          ctx.closePath();
          ctx.stroke();
        }

        ctx.restore();
      }
    }

    function initParticles() {
      particles = [];
      const density = width > 768 ? 55 : 30;
      for (let i = 0; i < density; i++) {
        particles.push(new AntigravityParticle());
      }
    }

    function animateParticles() {
      ctx.clearRect(0, 0, width, height);

      // Draw subtle connecting lines between close particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 85) {
            ctx.save();
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = '#00D2FF';
            ctx.globalAlpha = (1 - dist / 85) * 0.08;
            ctx.lineWidth = 0.8;
            ctx.stroke();
            ctx.restore();
          }
        }
      }

      particles.forEach((p) => {
        p.update();
        p.draw();
      });

      animationFrameId = requestAnimationFrame(animateParticles);
    }

    // Set up canvas & resize listeners
    resizeCanvas();
    initParticles();

    if (!prefersReducedMotion) {
      animateParticles();
    } else {
      // Draw static single frame for reduced motion preference
      particles.forEach((p) => p.draw());
    }

    window.addEventListener('resize', () => {
      resizeCanvas();
      initParticles();
      if (prefersReducedMotion) {
        particles.forEach((p) => p.draw());
      }
    });

    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    window.addEventListener('mouseleave', () => {
      mouse.x = -1000;
      mouse.y = -1000;
    });

    // Pause on hidden tab to save battery
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      } else if (!document.hidden && !prefersReducedMotion) {
        animateParticles();
      }
    });
  }

  /* ==========================================================================
     2. Sticky Glass Header & Mobile Navigation Drawer
     ========================================================================== */
  const header = document.getElementById('header');
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');
  const backToTopBtn = document.getElementById('back-to-top');

  function handleScroll() {
    const scrollY = window.scrollY;

    // Header glass darkening on scroll
    if (scrollY > 30) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Back to top floating button
    if (backToTopBtn) {
      if (scrollY > 450) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Mobile Menu Toggle
  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.contains('open');
      if (isOpen) {
        closeMobileDrawer();
      } else {
        openMobileDrawer();
      }
    });

    function openMobileDrawer() {
      mobileDrawer.classList.add('open');
      mobileToggle.classList.add('active');
      mobileToggle.setAttribute('aria-expanded', 'true');
      mobileDrawer.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }

    function closeMobileDrawer() {
      mobileDrawer.classList.remove('open');
      mobileToggle.classList.remove('active');
      mobileToggle.setAttribute('aria-expanded', 'false');
      mobileDrawer.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    mobileLinks.forEach((link) => {
      link.addEventListener('click', closeMobileDrawer);
    });
  }

  /* ==========================================================================
     3. Magnetic Buttons
     ========================================================================== */
  if (!prefersReducedMotion) {
    const magneticBtns = document.querySelectorAll('[data-magnetic]');

    magneticBtns.forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const deltaX = (e.clientX - centerX) * 0.35;
        const deltaY = (e.clientY - centerY) * 0.35;

        btn.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
      });

      btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translate(0px, 0px)';
      });
    });
  }

  /* ==========================================================================
     4. Mouse-Tracking Radial Spotlight Hover Effect
     ========================================================================== */
  const spotlightCards = document.querySelectorAll('[data-spotlight]');

  spotlightCards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });

  /* ==========================================================================
     6. Scroll-Triggered Animated Metrics Counter Bar
     ========================================================================== */
  const counterNumbers = document.querySelectorAll('.counter-number');
  let countersAnimated = false;

  function easeOutQuad(t) {
    return t * (2 - t);
  }

  function animateCounters() {
    if (countersAnimated) return;
    countersAnimated = true;

    counterNumbers.forEach((el) => {
      const target = parseFloat(el.getAttribute('data-target'));
      const decimals = parseInt(el.getAttribute('data-decimal') || '0', 10);
      const duration = 2000;
      const startTime = performance.now();

      function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easedProgress = easeOutQuad(progress);
        const currentVal = easedProgress * target;

        el.textContent = currentVal.toFixed(decimals);

        if (progress < 1) {
          requestAnimationFrame(update);
        } else {
          el.textContent = target.toFixed(decimals);
        }
      }

      requestAnimationFrame(update);
    });
  }

  const metricsSection = document.getElementById('metrics-bar');
  if (metricsSection && 'IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounters();
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );
    counterObserver.observe(metricsSection);
  } else {
    // Fallback if observer not supported
    animateCounters();
  }

  /* ==========================================================================
     7. Interactive Case Study Slider
     ========================================================================== */
  const caseTrack = document.getElementById('case-track');
  const prevBtn = document.getElementById('case-prev');
  const nextBtn = document.getElementById('case-next');
  const sliderDots = document.querySelectorAll('.slider-dot');
  const slides = document.querySelectorAll('.case-slide');
  let currentSlide = 0;
  let autoPlayTimer = null;

  function updateSlider(index) {
    if (!caseTrack || slides.length === 0) return;
    currentSlide = (index + slides.length) % slides.length;
    caseTrack.style.transform = `translateX(-${currentSlide * 100}%)`;

    sliderDots.forEach((dot, i) => {
      const isActive = i === currentSlide;
      dot.classList.toggle('active', isActive);
      dot.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });
  }

  if (prevBtn && nextBtn && caseTrack) {
    prevBtn.addEventListener('click', () => {
      updateSlider(currentSlide - 1);
      resetAutoPlay();
    });

    nextBtn.addEventListener('click', () => {
      updateSlider(currentSlide + 1);
      resetAutoPlay();
    });

    sliderDots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const slideIdx = parseInt(dot.getAttribute('data-slide'), 10);
        updateSlider(slideIdx);
        resetAutoPlay();
      });
    });

    // Touch Swipe Support
    let touchStartX = 0;
    let touchEndX = 0;

    caseTrack.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    caseTrack.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipe();
    }, { passive: true });

    function handleSwipe() {
      const swipeDistance = touchEndX - touchStartX;
      if (Math.abs(swipeDistance) > 40) {
        if (swipeDistance < 0) {
          updateSlider(currentSlide + 1); // Next
        } else {
          updateSlider(currentSlide - 1); // Prev
        }
        resetAutoPlay();
      }
    }

    // Auto Advance every 7 seconds if not hovering
    function startAutoPlay() {
      if (prefersReducedMotion) return;
      autoPlayTimer = setInterval(() => {
        updateSlider(currentSlide + 1);
      }, 7000);
    }

    function resetAutoPlay() {
      clearInterval(autoPlayTimer);
      startAutoPlay();
    }

    caseTrack.addEventListener('mouseenter', () => clearInterval(autoPlayTimer));
    caseTrack.addEventListener('mouseleave', () => startAutoPlay());

    startAutoPlay();
  }

  /* ==========================================================================
     8. Interactive ROI Growth Calculator
     ========================================================================== */
  const spendSlider = document.getElementById('spend-slider');
  const cvrSlider = document.getElementById('cvr-slider');
  const aovSlider = document.getElementById('aov-slider');

  const spendValText = document.getElementById('spend-val-text');
  const cvrValText = document.getElementById('cvr-val-text');
  const aovValText = document.getElementById('aov-val-text');

  const unlockedMonthlyRevEl = document.getElementById('unlocked-monthly-rev');
  const projectedRoasEl = document.getElementById('projected-roas');
  const projectedCvrEl = document.getElementById('projected-cvr');
  const projectedAnnualEl = document.getElementById('projected-annual');

  function calculateROI() {
    if (!spendSlider || !cvrSlider || !aovSlider) return;

    const spend = parseFloat(spendSlider.value);
    const cvr = parseFloat(cvrSlider.value);
    const aov = parseFloat(aovSlider.value);

    // Format US Dollar input labels for hospitality direct-booking projections
    spendValText.textContent = `$${spend.toLocaleString('en-US')}`;
    cvrValText.textContent = `${cvr.toFixed(1)}%`;
    aovValText.textContent = `$${aov.toLocaleString('en-US')}`;

    // Estimated qualified travelers driven from current hospitality ad spend (Avg CPC ~ $1.35 across Google Hotel & Meta)
    const estimatedVisitors = spend / 1.35;
    const currentBookings = estimatedVisitors * (cvr / 100);
    const currentRev = currentBookings * aov;

    // Webbird Hospitality Optimization Multipliers:
    // 1. Lift in direct booking CVR via sub-second UX, PMS express sync & AI Concierge (+45% to +65%)
    const cvrLiftPct = Math.max(38, 70 - cvr * 8); 
    const targetCvr = cvr * (1 + cvrLiftPct / 100);

    // 2. Efficiency lift via Google Hotel Ads & feeder-market creative testing (+28% more qualified traveler intent)
    const optimizedVisitors = estimatedVisitors * 1.28;
    const optimizedBookings = optimizedVisitors * (targetCvr / 100);
    const optimizedRev = optimizedBookings * aov;

    // Incremental Direct Booking Revenue
    const unlockedMonthly = Math.round(optimizedRev - currentRev);
    const projectedRoas = (optimizedRev / spend).toFixed(2);
    const annualLift = unlockedMonthly * 12;

    // Update DOM
    unlockedMonthlyRevEl.textContent = `+$${unlockedMonthly.toLocaleString('en-US')}`;
    projectedRoasEl.textContent = `${projectedRoas}x`;
    projectedCvrEl.textContent = `+${Math.round(cvrLiftPct)}%`;

    if (annualLift >= 1000000) {
      projectedAnnualEl.textContent = `+$${(annualLift / 1000000).toFixed(1)}M/yr`;
    } else {
      projectedAnnualEl.textContent = `+$${(annualLift / 1000).toFixed(1)}k/yr`;
    }
  }

  if (spendSlider && cvrSlider && aovSlider) {
    [spendSlider, cvrSlider, aovSlider].forEach((slider) => {
      slider.addEventListener('input', calculateROI);
    });
    calculateROI();
  }

  /* ==========================================================================
     9. Interactive Audit Request Consultation Form
     ========================================================================== */
  // Service chips multi-select
  const serviceChips = document.querySelectorAll('.service-chip');
  const selectedServicesInput = document.getElementById('selected-services');

  if (serviceChips.length > 0 && selectedServicesInput) {
    serviceChips.forEach((chip) => {
      chip.addEventListener('click', () => {
        chip.classList.toggle('active');
        const activeServices = Array.from(
          document.querySelectorAll('.service-chip.active')
        ).map((c) => c.getAttribute('data-service'));

        selectedServicesInput.value = activeServices.join(', ') || 'General Growth';
      });
    });
  }

  // Budget radio buttons selection visual state
  const budgetButtons = document.querySelectorAll('.budget-btn');
  budgetButtons.forEach((label) => {
    label.addEventListener('click', () => {
      budgetButtons.forEach((b) => b.classList.remove('active'));
      label.classList.add('active');
    });
  });

  // Form Validation & Submission
  const auditForm = document.getElementById('audit-form');
  const nameInput = document.getElementById('form-name');
  const emailInput = document.getElementById('form-email');
  const websiteInput = document.getElementById('form-website');
  const submitBtn = document.getElementById('submit-btn');

  const nameError = document.getElementById('name-error');
  const emailError = document.getElementById('email-error');
  const websiteError = document.getElementById('website-error');

  const successModal = document.getElementById('success-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalDoneBtn = document.getElementById('modal-done-btn');
  const confirmClientName = document.getElementById('confirm-client-name');
  const confirmClientDomain = document.getElementById('confirm-client-domain');

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function validateUrl(url) {
    return /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/.test(url);
  }

  if (auditForm) {
    auditForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      // Validate Name
      if (!nameInput.value.trim()) {
        nameInput.classList.add('error');
        nameError.classList.add('visible');
        isValid = false;
      } else {
        nameInput.classList.remove('error');
        nameError.classList.remove('visible');
      }

      // Validate Email
      if (!validateEmail(emailInput.value.trim())) {
        emailInput.classList.add('error');
        emailError.classList.add('visible');
        isValid = false;
      } else {
        emailInput.classList.remove('error');
        emailError.classList.remove('visible');
      }

      // Validate Website
      if (!websiteInput.value.trim() || !validateUrl(websiteInput.value.trim())) {
        websiteInput.classList.add('error');
        websiteError.classList.add('visible');
        isValid = false;
      } else {
        websiteInput.classList.remove('error');
        websiteError.classList.remove('visible');
      }

      if (!isValid) return;

      // Show submitting state
      submitBtn.disabled = true;
      const originalText = submitBtn.querySelector('.btn-text').textContent;
      submitBtn.querySelector('.btn-text').textContent = 'Analyzing Site & Allocating Squad...';

      setTimeout(() => {
        // Reset submit button
        submitBtn.disabled = false;
        submitBtn.querySelector('.btn-text').textContent = originalText;

        // Populate modal with submitted data
        const clientName = nameInput.value.trim().split(' ')[0] || 'Partner';
        let domain = websiteInput.value.trim().replace(/https?:\/\//, '').replace(/\/.*$/, '');
        confirmClientName.textContent = clientName;
        confirmClientDomain.textContent = domain || 'yourbrand.com';

        // Open Confirmation Modal
        openModal();

        // Reset form
        auditForm.reset();
        serviceChips.forEach((c, idx) => c.classList.toggle('active', idx === 0));
        budgetButtons.forEach((b, idx) => b.classList.toggle('active', idx === 1));
      }, 1200);
    });
  }

  function openModal() {
    if (!successModal) return;
    successModal.classList.add('open');
    successModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!successModal) return;
    successModal.classList.remove('open');
    successModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  if (modalDoneBtn) modalDoneBtn.addEventListener('click', closeModal);

  if (successModal) {
    successModal.addEventListener('click', (e) => {
      if (e.target === successModal) closeModal();
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && successModal && successModal.classList.contains('open')) {
      closeModal();
    }
  });

  /* ==========================================================================
     10. FAQ Accordion
     ========================================================================== */
  const faqQuestions = document.querySelectorAll('.faq-question');

  faqQuestions.forEach((question) => {
    question.addEventListener('click', () => {
      const isExpanded = question.getAttribute('aria-expanded') === 'true';
      const answer = question.nextElementSibling;

      // Close other open FAQs
      faqQuestions.forEach((otherQ) => {
        if (otherQ !== question) {
          otherQ.setAttribute('aria-expanded', 'false');
          if (otherQ.nextElementSibling) {
            otherQ.nextElementSibling.style.maxHeight = null;
          }
        }
      });

      // Toggle current FAQ
      if (isExpanded) {
        question.setAttribute('aria-expanded', 'false');
        answer.style.maxHeight = null;
      } else {
        question.setAttribute('aria-expanded', 'true');
        answer.style.maxHeight = `${answer.scrollHeight + 32}px`;
      }
    });
  });

  /* ==========================================================================
     11. Footer Copyright Current Year
     ========================================================================== */
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* ==========================================================================
     11b. Scroll Progress Bar
     ========================================================================== */
  const scrollProgressBar = document.querySelector('.scroll-progress-bar');
  if (scrollProgressBar) {
    function updateScrollProgress() {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? scrollTop / docHeight : 0;
      scrollProgressBar.style.transform = `scaleX(${progress})`;
    }
    window.addEventListener('scroll', updateScrollProgress, { passive: true });
    updateScrollProgress();
  }

  /* ==========================================================================
     11c. Scroll-Triggered Reveal Animations (IntersectionObserver)
     ========================================================================== */
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .reveal-rotate, .stagger-enter');

  if (revealElements.length > 0 && 'IntersectionObserver' in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    // Fallback: show all immediately
    revealElements.forEach((el) => el.classList.add('revealed'));
  }

  /* ==========================================================================
     11d. Section Tag Underline Reveal
     ========================================================================== */
  const sectionTags = document.querySelectorAll('.section-tag');

  if (sectionTags.length > 0 && 'IntersectionObserver' in window && !prefersReducedMotion) {
    const tagObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            tagObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    sectionTags.forEach((tag) => tagObserver.observe(tag));
  } else {
    sectionTags.forEach((tag) => tag.classList.add('revealed'));
  }

  /* ==========================================================================
     11e. Cursor Trail Effect (Desktop Only)
     ========================================================================== */
  if (!prefersReducedMotion && window.matchMedia('(pointer: fine)').matches) {
    const TRAIL_COUNT = 6;
    const trailDots = [];

    for (let i = 0; i < TRAIL_COUNT; i++) {
      const dot = document.createElement('div');
      dot.className = 'cursor-trail-dot';
      dot.style.width = `${8 - i}px`;
      dot.style.height = `${8 - i}px`;
      dot.style.opacity = `${0.5 - i * 0.07}`;
      document.body.appendChild(dot);
      trailDots.push({ el: dot, x: 0, y: 0 });
    }

    let trailMouseX = 0;
    let trailMouseY = 0;
    let trailVisible = false;

    document.addEventListener('mousemove', (e) => {
      trailMouseX = e.clientX;
      trailMouseY = e.clientY;
      if (!trailVisible) {
        trailVisible = true;
        trailDots.forEach((d) => d.el.classList.add('visible'));
      }
    });

    document.addEventListener('mouseleave', () => {
      trailVisible = false;
      trailDots.forEach((d) => d.el.classList.remove('visible'));
    });

    function animateTrail() {
      let prevX = trailMouseX;
      let prevY = trailMouseY;

      trailDots.forEach((dot, i) => {
        const speed = 0.25 - i * 0.03;
        dot.x += (prevX - dot.x) * speed;
        dot.y += (prevY - dot.y) * speed;
        dot.el.style.transform = `translate(${dot.x - 4}px, ${dot.y - 4}px)`;
        prevX = dot.x;
        prevY = dot.y;
      });

      requestAnimationFrame(animateTrail);
    }

    animateTrail();
  }

  /* ==========================================================================
     11f. Ripple Click Effect on Buttons
     ========================================================================== */
  document.querySelectorAll('.btn-primary, .btn-secondary, .slider-btn, .service-chip, .budget-btn, .filter-tab-btn').forEach((btn) => {
    btn.classList.add('ripple-effect');
    btn.addEventListener('click', function (e) {
      const circle = document.createElement('span');
      circle.className = 'ripple-circle';
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      circle.style.width = circle.style.height = `${size}px`;
      circle.style.left = `${e.clientX - rect.left - size / 2}px`;
      circle.style.top = `${e.clientY - rect.top - size / 2}px`;
      this.appendChild(circle);
      setTimeout(() => circle.remove(), 600);
    });
  });

  /* ==========================================================================
     11g. Ambient Glow Parallax on Scroll
     ========================================================================== */
  if (!prefersReducedMotion) {
    const ambientGlows = document.querySelectorAll('.ambient-glow');

    function updateParallax() {
      const scrollY = window.scrollY;
      ambientGlows.forEach((glow, i) => {
        const speed = 0.03 + i * 0.015;
        glow.style.transform = `translateY(${scrollY * speed}px)`;
      });
    }

    window.addEventListener('scroll', updateParallax, { passive: true });
  }

  /* ==========================================================================
     11h. Smooth Text Typing Effect
     ========================================================================== */
  const typingElements = document.querySelectorAll('.typing-text');

  if (typingElements.length > 0 && 'IntersectionObserver' in window && !prefersReducedMotion) {
    const typingObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('typed');
            typingObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    typingElements.forEach((el) => typingObserver.observe(el));
  }

  /* ==========================================================================
     11i. Smooth Hover Tilt on Testimonial & Value Cards
     ========================================================================== */
  if (!prefersReducedMotion) {
    const hoverTiltCards = document.querySelectorAll('.testimonial-card, .value-card, .office-hub-card, .team-member-card');

    hoverTiltCards.forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -5;
        const rotateY = ((x - centerX) / centerX) * 5;

        card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* ==========================================================================
     11j. Smooth Section Header Entrance on All Pages
     ========================================================================== */
  const sectionHeaders = document.querySelectorAll('.section-header');

  if (sectionHeaders.length > 0 && !prefersReducedMotion) {
    sectionHeaders.forEach((header) => {
      if (!header.classList.contains('reveal') && !header.classList.contains('reveal-scale')) {
        header.classList.add('reveal');
      }
    });

    // Re-observe newly added reveal elements
    if ('IntersectionObserver' in window) {
      const headerObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('revealed');
              headerObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );
      sectionHeaders.forEach((header) => headerObserver.observe(header));
    }
  }

  /* ==========================================================================
     12. Portfolio Category Filtering (Case Studies Page)
     ========================================================================== */
  const filterBtns = document.querySelectorAll('.filter-tab-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  if (filterBtns.length > 0 && portfolioItems.length > 0) {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');

        filterBtns.forEach((b) => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');

        portfolioItems.forEach((item) => {
          const category = item.getAttribute('data-category');
          if (filter === 'all' || category === filter) {
            item.classList.remove('hidden');
          } else {
            item.classList.add('hidden');
          }
        });
      });
    });
  }

})();
