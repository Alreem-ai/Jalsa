// Simple interactivity for Jalsa site
// Add a slight brightness effect on hover for all buttons
document.querySelectorAll('.btn').forEach((btn) => {
  btn.addEventListener('mouseover', () => {
    btn.style.filter = 'brightness(1.15)';
  });
  btn.addEventListener('mouseout', () => {
    btn.style.filter = 'brightness(1)';
  });
});

// Smooth scroll to sections when clicking navbar links
document.querySelectorAll('nav a').forEach((link) => {
  link.addEventListener('click', (event) => {
    // Prevent default anchor jump
    event.preventDefault();
    const targetId = link.getAttribute('href');
    const target = document.querySelector(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});