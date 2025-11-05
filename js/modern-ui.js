// Initialize animations and modern UI features
document.addEventListener('DOMContentLoaded', function() {
    // Initialize AOS (Animate on Scroll)
    if (typeof AOS !== 'undefined') {
      AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true
      });
    }
    
    // Initialize GSAP animations if available
    if (typeof gsap !== 'undefined') {
      initGSAPAnimations();
    }
    
    // Initialize Anime.js animations if available
    if (typeof anime !== 'undefined') {
      initAnimeAnimations();
    }
    
    // Initialize navbar scroll effect
    initNavbarScroll();
    
    // Initialize member cards
    initMemberCards();
    
    // Initialize blog cards
    initBlogCards();
    
    // Initialize smooth scrolling
    initSmoothScrolling();
});
  
// GSAP Animations
function initGSAPAnimations() {
  // Hero section animation
  const heroContent = document.querySelector('.hero-content');
  if (heroContent) {
    gsap.from(heroContent, {
      y: 100,
      opacity: 0,
      duration: 1,
      ease: 'power3.out'
    });
  }
  
  // Staggered animations for cards
  const cards = document.querySelectorAll('.card-modern');
  if (cards.length > 0) {
    gsap.from(cards, {
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: 'back.out(1.7)',
      scrollTrigger: {
        trigger: '.card-modern',
        start: 'top 80%'
      }
    });
  }
}

// Anime.js Animations
function initAnimeAnimations() {
  // Animate section headings
  const headings = document.querySelectorAll('.section-heading');
  if (headings.length > 0) {
    anime({
      targets: '.section-heading',
      opacity: [0, 1],
      translateY: [50, 0],
      easing: 'easeOutExpo',
      duration: 1200,
      delay: anime.stagger(100)
    });
  }
}

// Initialize navbar scroll effect and side menu
function initNavbarScroll() {
  const navbar = document.querySelector('.navbar');
  const navbarCollapse = document.querySelector('.navbar-collapse');
  const navbarToggler = document.querySelector('.navbar-toggler');
  
  if (navbar) {
    navbar.classList.add('navbar-modern');
    
    // Scroll effect
    window.addEventListener('scroll', function() {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
        navbar.style.padding = '0.5rem 0';
      } else {
        navbar.classList.remove('scrolled');
        navbar.style.padding = '1rem 0';
      }
    });
    
    const getCollapseInstance = () => {
      if (!navbarCollapse || typeof bootstrap === 'undefined' || !bootstrap.Collapse) {
        return null;
      }
      return bootstrap.Collapse.getOrCreateInstance(navbarCollapse, { toggle: false });
    };

    const closeMenu = () => {
      const instance = getCollapseInstance();
      if (instance) {
        instance.hide();
      } else if (navbarCollapse) {
        navbarCollapse.classList.remove('show');
      }
      document.body.classList.remove('menu-open');
      if (navbarToggler) {
        navbarToggler.setAttribute('aria-expanded', 'false');
      }
    };

    // if (navbarCollapse && !document.querySelector('.close-menu')) {
    //   const closeButton = document.createElement('div');
    //   closeButton.className = 'close-menu';
    //   closeButton.innerHTML = '<span>&times;</span>';
    //   closeButton.setAttribute('aria-label', 'Close menu');
    //   navbarCollapse.prepend(closeButton);

    //   closeButton.addEventListener('click', closeMenu);

    //   closeButton.addEventListener('touchend', function(e) {
    //     if (e.cancelable) {
    //       e.preventDefault();
    //     }
    //     this.click();
    //   }, { passive: false });
    // }

    document.addEventListener('click', function(event) {
      if (!navbarCollapse || !navbarCollapse.classList.contains('show')) return;

      const clickedInsideCollapse = navbarCollapse.contains(event.target);
      const clickedToggler = event.target.closest('.navbar-toggler');
      if (!clickedInsideCollapse && !clickedToggler) {
        closeMenu();
      }
    });

    if (navbarCollapse) {
      navbarCollapse.addEventListener('shown.bs.collapse', function() {
        document.body.classList.add('menu-open');
        if (navbarToggler) {
          navbarToggler.setAttribute('aria-expanded', 'true');
        }
      });

      navbarCollapse.addEventListener('hidden.bs.collapse', function() {
        document.body.classList.remove('menu-open');
        if (navbarToggler) {
          navbarToggler.setAttribute('aria-expanded', 'false');
        }
      });
    }
  }
}

// Member cards initialization
function initMemberCards() {
  const memberCards = document.querySelectorAll('.member-card');
  memberCards.forEach(card => {
    card.classList.add('member-card-modern');
    
    // Add tilt effect
    card.addEventListener('mousemove', function(e) {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * 5;
      const rotateY = ((x - centerX) / centerX) * -5;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
    });
    
    card.addEventListener('mouseleave', function() {
      card.style.transform = '';
    });
  });
}

// Blog cards initialization
function initBlogCards() {
  const blogCards = document.querySelectorAll('.blog-card');
  blogCards.forEach(card => {
    card.classList.add('blog-card-modern');
  });
}

// Smooth scrolling for anchor links
function initSmoothScrolling() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 80, // Adjust for navbar height
          behavior: 'smooth'
        });
      }
    });
  });
}

// Parallax effect for hero background
window.addEventListener('scroll', function() {
  const heroSection = document.querySelector('.hero-bg-image');
  if (heroSection) {
    const scrollPosition = window.pageYOffset;
    heroSection.style.transform = `translateY(${scrollPosition * 0.4}px)`;
  }
});

// Enhanced Carousel Initialization
function initCarousel() {
  const carousel = document.getElementById('workCarousel');
  if (!carousel) return;
  
  // Add indicators if they don't exist
  if (!carousel.querySelector('.carousel-indicators')) {
    const carouselItems = carousel.querySelectorAll('.carousel-item');
    const indicatorsContainer = document.createElement('div');
    indicatorsContainer.className = 'carousel-indicators';
    
    carouselItems.forEach((item, index) => {
      const indicator = document.createElement('button');
      indicator.type = 'button';
      indicator.setAttribute('data-bs-target', '#workCarousel');
      indicator.setAttribute('data-bs-slide-to', index);
      if (index === 0) indicator.className = 'active';
      indicatorsContainer.appendChild(indicator);
    });
    
    carousel.appendChild(indicatorsContainer);
  }
  
  // Add hover effect for captions
  const carouselItems = carousel.querySelectorAll('.carousel-item');
  carouselItems.forEach(item => {
    const img = item.querySelector('img');
    const caption = item.querySelector('.carousel-caption');
    
    if (img && caption) {
      img.addEventListener('mouseenter', () => {
        caption.style.transform = 'translateY(-10px)';
      });
      
      img.addEventListener('mouseleave', () => {
        caption.style.transform = '';
      });
    }
  });
}

// Initialize carousel enhancements
document.addEventListener('DOMContentLoaded', function() {
  // Initialize enhanced carousel
  initCarousel();
});