const campoBusca = document.getElementById('busca');

campoBusca.addEventListener('input', () => {
  const termo = campoBusca.value.toLowerCase();

  cards.forEach((card) => {
    const texto = card.textContent.toLowerCase();
    card.style.display = texto.includes(termo) ? '' : 'none';
  });
});

const formulario = document.getElementById('form-livro');
const grade = document.querySelector('.grade');

formulario.addEventListener('submit', (evento) => {
  evento.preventDefault();

  const titulo = document.getElementById('titulo').value;
  const categoria = document.getElementById('categoria').value;
  const idioma = document.getElementById('idioma').value;

  const card = document.createElement('article');
  card.className = 'card';
  card.innerHTML = `<h3>${titulo}</h3>
    <p>Categoria: ${categoria}</p>
    <p>Idioma: ${idioma}</p>`;

  grade.appendChild(card);
  formulario.reset();
  campoBusca.addEventListener('input', () => {
  const termo = campoBusca.value.toLowerCase();
  const cards = document.querySelectorAll('.card');
});
});