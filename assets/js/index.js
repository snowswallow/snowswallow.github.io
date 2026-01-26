var cards = 
document.querySelectorAll('.cat-card');

[...cards].forEach((card) => {
  card.addEventListener( 'click', () => {
    card.classList.toggle('is-flipped');
  });
});


var quotes = [
   'A Bird, came down the Walk – He did not know I saw -',
   'There was once a road through the woods, Before they planted the trees. It is underneath the coppice and heath, And the thin anemones.',
]
function randomQuotes() {
    let idx = Math.floor(Math.random() * quotes.length);
    let element = document.getElementById("quote");
    if (!element) return;

    document.getElementById('quote').innerHTML = quotes[idx]
}

randomQuotes();