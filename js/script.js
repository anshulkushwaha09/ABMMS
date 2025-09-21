// Scroll to Top button
window.addEventListener('scroll', function() {
  const scrollButton = document.getElementById('scrollTop');
  if (scrollButton) {
      if (window.scrollY > 300) {
          scrollButton.style.display = 'block';
      } else {
          scrollButton.style.display = 'none';
      }
  }
});

function scrollToTop() {
  window.scrollTo({
      top: 0,
      behavior: 'smooth'
  });
}

// Page Scroll Animations
document.addEventListener('DOMContentLoaded', function() {
  const sections = document.querySelectorAll('section');
  const options = { threshold: 0.2 };

  const observer = new IntersectionObserver(function(entries, observer) {
      entries.forEach(entry => {
          if (entry.isIntersecting) {
              entry.target.classList.add('visible');
          }
      });
  }, options);

  sections.forEach(section => {
      observer.observe(section);
  });

  // Initialize member cards in National Body section
  initializeMemberCards();
});

// Initialize member cards with data
function initializeMemberCards() {
  const membersContainer = document.getElementById('membersContainer');
  if (!membersContainer || typeof members === 'undefined') return;

  // Clear container
  membersContainer.innerHTML = '';
  
  // Add member cards
  members.forEach(member => {
      const card = createMemberCard(member);
      membersContainer.appendChild(card);
  });
}

// Create member card element
function createMemberCard(member) {
  const col = document.createElement('div');
  col.className = 'col-md-4 col-lg-3 mb-4';
  
  const card = document.createElement('div');
  card.className = 'member-card card-modern';
  card.setAttribute('data-aos', 'fade-up');
  
  // Default image if member image doesn't exist
  const imgSrc = member.image || 'images/placeholder.jpg';
  
  card.innerHTML = `
      <div class="member-img-container">
          <img src="${imgSrc}" alt="${member.name}" class="member-img w-100">
      </div>
      <div class="member-info">
          <h3 class="member-name">${member.name}</h3>
          <p class="member-position">${member.position}</p>
          <p class="member-bio">${member.bio}</p>
          <div class="member-contact">
              <a href="tel:${member.phone}" class="btn btn-sm btn-light me-2"><i class="fas fa-phone"></i></a>
              <a href="mailto:${member.email}" class="btn btn-sm btn-light"><i class="fas fa-envelope"></i></a>
          </div>
      </div>
  `;
  
  col.appendChild(card);
  return col;
}

// 3D tilt effect for cards
document.addEventListener('DOMContentLoaded', function() {
  const cards = document.querySelectorAll('.animated-3d');
  cards.forEach(card => {
      card.addEventListener('mousemove', function(e) {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          const centerX = rect.width / 2;
          const centerY = rect.height / 2;
          const rotateX = ((y - centerY) / centerY) * 8; // max 8deg
          const rotateY = ((x - centerX) / centerX) * -8;
          card.style.transform = `scale(1.045) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
          card.style.zIndex = 2;
      });
      card.addEventListener('mouseleave', function() {
          card.style.transform = '';
          card.style.zIndex = '';
      });
      card.addEventListener('mousedown', function() {
          card.style.transform += ' scale(0.98)';
      });
      card.addEventListener('mouseup', function() {
          card.style.transform = '';
      });
  });
});
