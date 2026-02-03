// GSAP Registration
gsap.registerPlugin(ScrollTrigger);

// Navbar Scroll Effect
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Mobile Menu Toggle
const mobileToggle = document.querySelector('.mobile-toggle');
const navContainer = document.querySelector('.nav-container');
const body = document.body;

mobileToggle.addEventListener('click', () => {
  const isExpanded = mobileToggle.getAttribute('aria-expanded') === 'true';
  mobileToggle.setAttribute('aria-expanded', !isExpanded);
  mobileToggle.classList.toggle('active');
  navContainer.classList.toggle('active');
  body.classList.toggle('menu-open');
});

// Close mobile menu on link click
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    mobileToggle.setAttribute('aria-expanded', 'false');
    mobileToggle.classList.remove('active');
    navContainer.classList.remove('active');
    body.classList.remove('menu-open');
  });
});

// Close mobile menu on Esc key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && navContainer.classList.contains('active')) {
    mobileToggle.setAttribute('aria-expanded', 'false');
    mobileToggle.classList.remove('active');
    navContainer.classList.remove('active');
    body.classList.remove('menu-open');
  }
});

// Hero Animations
const heroTl = gsap.timeline();
heroTl.from(".opp-badge-center", { y: -20, opacity: 0, duration: 0.8, ease: "power3.out" })
  .from(".hero-title", { y: 30, opacity: 0, duration: 1, ease: "power4.out" }, "-=0.4")
  .from(".hero-subtitle", { y: 20, opacity: 0, duration: 0.8 }, "-=0.6")
  .from(".hero-description", { y: 20, opacity: 0, duration: 0.8 }, "-=0.6")
  .from(".hero-cta-group", { y: 20, opacity: 0, duration: 0.8 }, "-=0.6")
  .from(".hero-bottom", { y: 20, opacity: 0, duration: 1, ease: "power2.out" }, "-=0.4");

// Section Reveal Animations
const sections = document.querySelectorAll('section');
sections.forEach(section => {
  gsap.from(section.querySelectorAll('.badge, h1, h2, .about-text, .exp-card, .cert-card, .contact-info, .contact-form'), {
    scrollTrigger: {
      trigger: section,
      start: "top 80%",
      toggleActions: "play none none none"
    },
    y: 50,
    opacity: 0,
    duration: 0.8,
    stagger: 0.1,
    ease: "power2.out"
  });
});

// Skill Bars Animation
function animateVisibleSkills() {
  const visibleSkills = document.querySelectorAll('#skills-grid .skill-box[style*="display: block"], #skills-grid .skill-box:not([style*="display: none"])');
  visibleSkills.forEach(box => {
    const bar = box.querySelector('.skill-bar span');
    const percentText = box.querySelector('.skill-percent').textContent;

    gsap.to(bar, {
      width: percentText,
      duration: 1.5,
      ease: "power4.out",
      overwrite: true
    });
  });
}

// Initial ScrollTrigger for Skills Section
ScrollTrigger.create({
  trigger: "#skills",
  start: "top 80%",
  onEnter: () => animateVisibleSkills()
});

// Smooth Scroll Enhancement
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (!targetId || targetId === '#') return;

    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      e.preventDefault();

      // Close mobile menu if open
      mobileToggle.setAttribute('aria-expanded', 'false');
      mobileToggle.classList.remove('active');
      navContainer.classList.remove('active');
      body.classList.remove('menu-open');

      const navbarHeight = 80;
      const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navbarHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// Back to Top button
const backToTop = document.querySelector('.back-to-top');
if (backToTop) {
  backToTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// Refresh ScrollTrigger on load
window.addEventListener('load', () => {
  ScrollTrigger.refresh();
});

// Skills Tab Switching Logic
const tabBtns = document.querySelectorAll('.tab-btn');
const skillBoxes = document.querySelectorAll('#skills-grid .skill-box');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Remove active class from all buttons
    tabBtns.forEach(b => b.classList.remove('active'));
    // Add active class to clicked button
    btn.classList.add('active');

    const category = btn.getAttribute('data-category');

    // Show/Hide skill boxes with animation
    skillBoxes.forEach(box => {
      const boxCategory = box.getAttribute('data-category');
      const bar = box.querySelector('.skill-bar span');
      const percent = box.querySelector('.skill-percent').textContent;

      if (boxCategory === category) {
        box.style.display = 'block';
        // Reset and re-animate bars
        gsap.fromTo(bar,
          { width: 0 },
          {
            width: percent,
            duration: 1.2,
            ease: "power3.out",
            delay: 0.1
          }
        );
      } else {
        box.style.display = 'none';
        bar.style.width = '0%'; // Reset for next time
      }
    });

    // Refresh ScrollTrigger to account for layout change
    setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);
  });
});

// Floating Icons System
class FloatingIcons {
  constructor(options = {}) {
    this.container = document.getElementById('floating-icons');
    this.icons = options.icons || ['shield', 'lock', 'code', 'bug', 'terminal', 'user-secret'];
    this.density = options.density || 15;
    this.minSpeed = options.minSpeed || 20;
    this.maxSpeed = options.maxSpeed || 40;
    this.minSize = options.minSize || 15;
    this.maxSize = options.maxSize || 40;

    if (this.container) this.init();
  }

  init() {
    for (let i = 0; i < this.density; i++) {
      this.createIcon();
    }
  }

  createIcon() {
    const iconEl = document.createElement('div');
    const iconName = this.icons[Math.floor(Math.random() * this.icons.length)];
    iconEl.className = 'floating-icon';
    iconEl.innerHTML = `<i class='fas fa-${iconName}'></i>`;

    const size = Math.random() * (this.maxSize - this.minSize) + this.minSize;
    const posX = Math.random() * 100;
    const posY = Math.random() * 100;
    const duration = Math.random() * (this.maxSpeed - this.minSpeed) + this.minSpeed;
    const delay = Math.random() * -duration;
    const opacity = Math.random() * (0.15 - 0.05) + 0.05;

    Object.assign(iconEl.style, {
      fontSize: `${size}px`,
      left: `${posX}%`,
      top: `${posY}%`,
      opacity: opacity,
      animation: `drift ${duration}s infinite alternate ease-in-out ${delay}s`,
      filter: Math.random() > 0.5 ? 'blur(1px)' : 'none'
    });

    this.container.appendChild(iconEl);
  }
}

// Initialize Floating Icons System
document.addEventListener('DOMContentLoaded', () => {
  new FloatingIcons({
    density: 15,
    minSpeed: 40,
    maxSpeed: 80,
    icons: ['brain', 'robot', 'microchip', 'atom', 'network-wired', 'circle-nodes', 'bolt', 'rocket']
  });

  // Typing Animation for Hero Section
  const typingText = document.getElementById('typing-text');
  if (typingText) {
    const textToType = " Hemapriya";
    let speed = 150;
    let i = 0;

    function typeWriter() {
      if (i < textToType.length) {
        typingText.textContent += textToType.charAt(i);
        i++;
        setTimeout(typeWriter, speed);
      }
    }

    // Start typing after initial hero animations
    setTimeout(typeWriter, 1000);
  }

  // --- Advanced Security System ---
  const SecuritySystem = {
    config: {
      linkedin: {
        user: "hema-priya-bhusarapu-aa868432a",
        base: "https://linkedin.com/in/"
      },
      github: {
        user: "Hemapriya1812",
        base: "https://github.com/"
      },
      email: {
        user: "hemapriyas1812",
        domain: "gmail.com"
      }
    },

    init() {
      this.obfuscateConnectLinks();
      this.setupImageProtection();
    },

    obfuscateConnectLinks() {
      // Email
      const emailAddr = `${this.config.email.user}@${this.config.email.domain}`;
      document.querySelectorAll('.dynamic-email-text').forEach(el => el.innerText = emailAddr);
      document.querySelectorAll('.dynamic-email-link').forEach(el => el.href = `mailto:${emailAddr}`);

      // LinkedIn
      const linkedinUrl = `${this.config.linkedin.base}${this.config.linkedin.user}`;
      document.querySelectorAll('.dynamic-linkedin-link').forEach(el => el.href = linkedinUrl);

      // GitHub
      const githubUrl = `${this.config.github.base}${this.config.github.user}`;
      document.querySelectorAll('.dynamic-github-link').forEach(el => el.href = githubUrl);
    },

    setupImageProtection() {
      const overlay = document.querySelector('.image-overlay');
      const img = document.querySelector('.protected-img img');

      if (overlay && img) {
        const triggerProtection = (e) => {
          e.preventDefault();
          img.classList.add('blur-active');
          setTimeout(() => img.classList.remove('blur-active'), 3000);
        };

        // Trigger blur on right click, long press, or drag attempt
        overlay.addEventListener('contextmenu', triggerProtection);
        overlay.addEventListener('dragstart', triggerProtection);
        overlay.addEventListener('mousedown', (e) => {
          if (e.button === 2) triggerProtection(e); // Right click
        });

        // For mobile long press (indirectly handled by contextmenu, but adding touch for robustness)
        overlay.addEventListener('touchstart', (e) => {
          this.touchTimer = setTimeout(() => triggerProtection(e), 500);
        });
        overlay.addEventListener('touchend', () => clearTimeout(this.touchTimer));
      }
    }
  };

  // Disable Right Click Globally
  document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
  }, false);

  // Disable Developer Tools and Source reveal shortcuts
  document.addEventListener('keydown', (e) => {
    // F12
    if (e.key === 'F12') {
      e.preventDefault();
      return false;
    }

    // Ctrl+Shift+I (Inspect), Ctrl+Shift+J (Console), Ctrl+Shift+C (Inspect Element), Ctrl+U (Source)
    if ((e.ctrlKey || e.metaKey) && (
      (e.shiftKey && (e.key === 'I' || e.key === 'J' || e.key === 'C')) ||
      e.key === 'u' || e.key === 'U'
    )) {
      e.preventDefault();
      return false;
    }

    // Disable Save (Ctrl+S) and Print (Ctrl+P)
    if ((e.ctrlKey || e.metaKey) && (e.key === 's' || e.key === 'S' || e.key === 'p' || e.key === 'P')) {
      e.preventDefault();
      return false;
    }

    // Global Zoom Disabling (Shortcuts)
    if ((e.ctrlKey || e.metaKey) && (e.key === '+' || e.key === '-' || e.key === '=' || e.key === '0')) {
      e.preventDefault();
      return false;
    }
  });

  // Global Zoom Disabling (Mouse Wheel)
  window.addEventListener('wheel', (e) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
    }
  }, { passive: false });

  // Prevent Pinch Zoom on Touch Screens
  document.addEventListener('touchstart', (e) => {
    if (e.touches.length > 1) {
      e.preventDefault();
    }
  }, { passive: false });





  // Initialize Security
  SecuritySystem.init();

});


