
document.addEventListener('DOMContentLoaded', () => {
    const generateButton = document.getElementById('generate-button');
    const numbersContainer = document.getElementById('numbers-container');
    const themeToggleButton = document.getElementById('theme-toggle-button');
    const body = document.body;

    // Theme initialization
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeButton(savedTheme);

    themeToggleButton.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeButton(newTheme);
    });

    function updateThemeButton(theme) {
        themeToggleButton.textContent = theme === 'light' ? 'Dark Mode' : 'Light Mode';
    }

    generateButton.addEventListener('click', () => {
...
        numbersContainer.innerHTML = ''; // Clear previous numbers
        const lottoNumbers = new Set();

        while (lottoNumbers.size < 6) {
            const randomNumber = Math.floor(Math.random() * 45) + 1;
            lottoNumbers.add(randomNumber);
        }

        const sortedNumbers = Array.from(lottoNumbers).sort((a, b) => a - b);

        sortedNumbers.forEach(number => {
            const circle = document.createElement('div');
            circle.classList.add('number-circle');
            circle.textContent = number;
            numbersContainer.appendChild(circle);
        });
    });
});
