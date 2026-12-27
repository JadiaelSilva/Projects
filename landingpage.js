const campoBusca = document.getElementById('busca');
const cards = document.querySelectorAll('.card');

campoBusca.addEventListener('input', () => {
  const termo = campoBusca.value.toLowerCase();

  cards.forEach((card) => {
    const texto = card.textContent.toLowerCase();
    card.style.display = texto.includes(termo) ? '' : 'none';
  });
});