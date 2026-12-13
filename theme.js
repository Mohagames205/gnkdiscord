const root = document.documentElement;
const themeToggle = document.querySelector('.theme-toggle');
const themeLabel = themeToggle.querySelector('.theme-label');

function updateTheme(theme) {
    const isDark = theme === 'dark';
    root.dataset.theme = theme;
    themeToggle.setAttribute('aria-checked', String(isDark));
    themeToggle.setAttribute('aria-label', isDark ? 'Donkere modus aan' : 'Lichte modus aan');
    themeLabel.textContent = isDark ? 'Donker' : 'Licht';
    localStorage.setItem('theme', theme);
}

updateTheme(root.dataset.theme);

themeToggle.addEventListener('click', () => {
    updateTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
});
