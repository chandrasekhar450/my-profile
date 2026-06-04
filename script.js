/* Premium Interactive Scripts */

document.addEventListener('DOMContentLoaded', () => {
  
  // 1. DYNAMIC MOUSE CURSOR GLOW TRAIL
  const cursorGlow = document.getElementById('cursor-glow');
  
  if (cursorGlow) {
    // Check if the device supports hover (mouse user vs touch device)
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    
    if (!isTouchDevice) {
      document.addEventListener('mousemove', (e) => {
        cursorGlow.style.left = `${e.clientX}px`;
        cursorGlow.style.top = `${e.clientY}px`;
      });
      
      // Expand glow on clickable items hover
      const interactiveElements = document.querySelectorAll('a, button, input, textarea, .glass-card');
      interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
          cursorGlow.style.width = '550px';
          cursorGlow.style.height = '550px';
        });
        el.addEventListener('mouseleave', () => {
          cursorGlow.style.width = '400px';
          cursorGlow.style.height = '400px';
        });
      });
    } else {
      // Hide cursor glow on touch screens to prevent weird sticky glow circles
      cursorGlow.style.display = 'none';
    }
  }

  // 2. TEXT TYPING CAROUSEL
  const typingTarget = document.querySelector('.typing-target');
  const roles = [
    "simple student AI tools.",
    "interactive coding playgrounds.",
    "educational coding platforms.",
    "accessible AI research."
  ];
  
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function typeEffect() {
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
      // Delete characters
      typingTarget.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50; // Deleting is faster
    } else {
      // Type characters
      typingTarget.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 120; // Normal typing speed
    }

    // Determine state changes
    if (!isDeleting && charIndex === currentRole.length) {
      isDeleting = true;
      typingSpeed = 1500; // Pause at full word
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingSpeed = 300; // Brief pause before starting next word
    }

    setTimeout(typeEffect, typingSpeed);
  }

  if (typingTarget && roles.length > 0) {
    typeEffect();
  }

  // 3. FLOATING BOTTOM DOCK ACTIVE SECTION HIGHLIGHTING ON SCROLL
  const sections = document.querySelectorAll('section');
  const dockItems = document.querySelectorAll('.dock-item');

  function updateActiveDockItem() {
    let currentActiveId = '';
    
    // Find the section currently occupying the viewport center
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 150;
      const sectionHeight = section.offsetHeight;
      const scrollPos = window.scrollY;

      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        currentActiveId = section.getAttribute('id');
      }
    });

    // Special case for reaching the bottom (Contact)
    if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 50) {
      currentActiveId = 'contact';
    }

    if (currentActiveId) {
      dockItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === `#${currentActiveId}`) {
          item.classList.add('active');
        }
      });
    }
  }

  // Update on scroll & load
  window.addEventListener('scroll', updateActiveDockItem);
  updateActiveDockItem();

  // Click handler for immediate active state switch
  dockItems.forEach(item => {
    item.addEventListener('click', function(e) {
      // Let standard anchor scrolling happen
      dockItems.forEach(d => d.classList.remove('active'));
      this.classList.add('active');
    });
  });

  // 5. SCROLL REVEAL OBSERVER
  const revealElements = document.querySelectorAll('.reveal');
  if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });
    revealElements.forEach(el => revealObserver.observe(el));
  }

});
