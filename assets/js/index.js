var cards = 
document.querySelectorAll('.cat-card');

[...cards].forEach((card) => {
  card.addEventListener( 'click', () => {
    card.classList.toggle('is-flipped');
  });
});

