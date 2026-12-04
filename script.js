const themeButtons = document.querySelectorAll('.theme-btn');
const ctaBtn = document.getElementById('cta-btn');
const message = document.getElementById('message');

// Load saved theme if available
const savedTheme = localStorage.getItem('site-theme');
if (savedTheme) {
  applyTheme(savedTheme);
}

// Add click events to theme buttons
themeButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const selectedTheme = btn.getAttribute('data-theme');
    applyTheme(selectedTheme);
    localStorage.setItem('site-theme', selectedTheme);
  });
});

function applyTheme(theme) {
  if (theme === 'sunset') {
    document.documentElement.removeAttribute('data-theme');
  } else {
    document.documentElement.setAttribute('data-theme', theme);
  }

  themeButtons.forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-theme') === theme);
  });
}

// Interactive button click
const funFacts = [
  "Awesome! Your theme preference is saved automatically.",
  "Tip: Edit the CSS variables to add your own custom colors!",
  "Looking sharp! Try switching to another color palette."
];

ctaBtn.addEventListener('click', () => {
  const randomFact = funFacts[Math.floor(Math.random() * funFacts.length)];
  message.textContent = randomFact;
});
