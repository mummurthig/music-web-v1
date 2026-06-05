document.addEventListener('DOMContentLoaded', () => {
  // Initialize general behaviors
  initNavbar();
  initScrollAnimations();
  initCustomCursor();
  initTiltEffect();
  initNewsletter();
});

/* ==========================================
   NAVBAR & SCROLL BEHAVIOR
   ========================================== */
function initNavbar() {
  const header = document.querySelector('.header');
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Toggle Header Class on Scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Mobile Menu Toggle
  if (hamburger) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
    });
  }

  // Close Menu on Link Click
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (hamburger && hamburger.classList.contains('active')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
      }
    });
  });

  // Set active link based on current page URL
  const currentPath = window.location.pathname;
  navLinks.forEach(link => {
    const linkHref = link.getAttribute('href');
    if (currentPath.endsWith(linkHref) || (currentPath === '/' && linkHref === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

/* ==========================================
   SCROLL TRIGGERS (Intersection Observer)
   ========================================== */
function initScrollAnimations() {
  const animatedElements = document.querySelectorAll('.animate-on-scroll');
  
  if ('IntersectionObserver' in window) {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animated');
          observer.unobserve(entry.target); // Trigger once
        }
      });
    }, observerOptions);

    animatedElements.forEach(element => {
      observer.observe(element);
    });
  } else {
    // Fallback if IntersectionObserver is not supported
    animatedElements.forEach(element => {
      element.classList.add('animated');
    });
  }
}

/* ==========================================
   CUSTOM MOUSE CURSOR
   ========================================== */
function initCustomCursor() {
  const dot = document.createElement('div');
  const outline = document.createElement('div');
  
  dot.className = 'custom-cursor-dot';
  outline.className = 'custom-cursor-outline';
  
  document.body.appendChild(dot);
  document.body.appendChild(outline);

  let mouseX = 0;
  let mouseY = 0;
  let outlineX = 0;
  let outlineY = 0;
  
  // Custom cursor movement with delay
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    dot.style.top = `${mouseY}px`;
    dot.style.left = `${mouseX}px`;
    
    if (!document.body.classList.contains('cursor-active')) {
      document.body.classList.add('cursor-active');
    }
  });

  // Smooth lerp animation for the outline cursor
  function animateOutline() {
    // Lerp factor
    const ease = 0.15;
    outlineX += (mouseX - outlineX) * ease;
    outlineY += (mouseY - outlineY) * ease;
    
    outline.style.top = `${outlineY}px`;
    outline.style.left = `${outlineX}px`;
    
    requestAnimationFrame(animateOutline);
  }
  requestAnimationFrame(animateOutline);

  // Hover states
  const hoverables = document.querySelectorAll('a, button, .clickable, .glass-card, input, textarea');
  hoverables.forEach(item => {
    item.addEventListener('mouseenter', () => {
      document.body.classList.add('cursor-hovering');
    });
    item.addEventListener('mouseleave', () => {
      document.body.classList.remove('cursor-hovering');
    });
  });

  // Hide cursor on leaving window
  document.addEventListener('mouseleave', () => {
    document.body.classList.remove('cursor-active');
  });
}

/* ==========================================
   3D TILT EFFECT ON CARDS
   ========================================== */
function initTiltEffect() {
  const cards = document.querySelectorAll('.tilt-card');
  
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const cardRect = card.getBoundingClientRect();
      const cardWidth = cardRect.width;
      const cardHeight = cardRect.height;
      
      // Calculate mouse position relative to center of the card
      const mouseX = e.clientX - cardRect.left - cardWidth / 2;
      const mouseY = e.clientY - cardRect.top - cardHeight / 2;
      
      // Calculate rotation degree (max 15deg)
      const rotateX = -(mouseY / (cardHeight / 2)) * 12;
      const rotateY = (mouseX / (cardWidth / 2)) * 12;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
    });
    
    card.style.transition = 'transform 0.1s ease';
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
      card.style.transition = 'transform 0.5s ease';
    });
  });
}

/* ==========================================
   SIMULATED NEWSLETTER FORM SUBMIT
   ========================================== */
function initNewsletter() {
  const form = document.querySelector('.newsletter-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input');
      const email = input.value.trim();
      
      if (email) {
        // Create popup notification style banner
        showNotification(`Awesome! Tracks and DJ tour details sent to ${email}`);
        input.value = '';
      }
    });
  }
}

// Global Notification Helper
window.showNotification = function(message) {
  const notification = document.createElement('div');
  notification.style.position = 'fixed';
  notification.style.bottom = '20px';
  notification.style.right = '20px';
  notification.style.background = 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)';
  notification.style.color = 'white';
  notification.style.padding = '1rem 2rem';
  notification.style.borderRadius = '50px';
  notification.style.boxShadow = '0 10px 25px rgba(139, 92, 246, 0.4)';
  notification.style.zIndex = '99999';
  notification.style.fontFamily = 'Outfit, sans-serif';
  notification.style.fontSize = '0.95rem';
  notification.style.fontWeight = '600';
  notification.style.opacity = '0';
  notification.style.transform = 'translateY(20px)';
  notification.style.transition = 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
  
  document.body.appendChild(notification);
  notification.innerText = message;
  
  // Trigger animation
  setTimeout(() => {
    notification.style.opacity = '1';
    notification.style.transform = 'translateY(0)';
  }, 100);
  
  // Remove after 4s
  setTimeout(() => {
    notification.style.opacity = '0';
    notification.style.transform = 'translateY(20px)';
    setTimeout(() => {
      notification.remove();
    }, 400);
  }, 4000);
};
