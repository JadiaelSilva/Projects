const campoBusca = document.getElementById('busca');
const formulario = document.getElementById('form-livro');
const grade = document.querySelector('.grade');

// Carrega os livros salvos (ou começa com lista vazia)
let livros = JSON.parse(localStorage.getItem('livros')) || [];

function salvarLivros() {
  localStorage.setItem('livros', JSON.stringify(livros));
}

function desenharLivros() {
  grade.innerHTML = '';

  livros.forEach((livro) => {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `<h3>${livro.titulo}</h3>
      <p>Categoria: ${livro.categoria}</p>
      <p>Idioma: ${livro.idioma}</p>`;
    grade.appendChild(card);
  });
}

formulario.addEventListener('submit', (evento) => {
  evento.preventDefault();

  livros.push({
    titulo: document.getElementById('titulo').value,
    categoria: document.getElementById('categoria').value,
    idioma: document.getElementById('idioma').value
  });

  salvarLivros();
  desenharLivros();
  formulario.reset();
});

campoBusca.addEventListener('input', () => {
  const termo = campoBusca.value.toLowerCase();
  const cards = document.querySelectorAll('.card');

  cards.forEach((card) => {
    const texto = card.textContent.toLowerCase();
    card.style.display = texto.includes(termo) ? '' : 'none';
  });
});

// Desenha os livros salvos ao abrir a página
desenharLivros();