document.addEventListener('DOMContentLoaded', function () {
  const toggleButton = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  const body = document.body;

  // Load saved theme from localStorage
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    body.classList.add('dark-mode');
    if (themeIcon) {
      themeIcon.textContent = 'light_mode';
    }
  }

  if (toggleButton) {
    toggleButton.addEventListener('click', function () {
      const isDark = body.classList.toggle('dark-mode');
      if (themeIcon) {
        themeIcon.textContent = isDark ? 'light_mode' : 'dark_mode';
      }
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
  }
});

