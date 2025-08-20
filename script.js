// Select the card
const card = document.querySelector('.card');

// Generate Confetti
for(let i = 0; i < 40; i++) {
  const confetti = document.createElement('div');
  confetti.classList.add('confetti');
}