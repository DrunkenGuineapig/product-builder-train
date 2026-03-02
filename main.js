
document.addEventListener('DOMContentLoaded', () => {
    const generateButton = document.getElementById('generate-button');
    const numbersContainer = document.getElementById('numbers-container');

    generateButton.addEventListener('click', () => {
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
