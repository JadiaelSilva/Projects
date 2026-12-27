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

  livros.forEach((livro, indice) => {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `<h3>${livro.titulo}</h3>
      <p>Tipo: ${livro.tipo || 'Livro'}</p>
      <p>Categoria: ${livro.categoria}</p>
      <p>Idioma: ${livro.idioma}</p>
      ${livro.anotacao ? `<p>📝 ${livro.anotacao}</p>` : ''}
      ${livro.link ? `<p><a href="${livro.link}" target="_blank">Abrir link</a></p>` : ''}
      <button class="excluir" data-indice="${indice}">Excluir</button>`;
    grade.appendChild(card);
  });
  
  livros.push({
  titulo: document.getElementById('titulo').value,
  tipo: document.getElementById('tipo').value,
  categoria: document.getElementById('categoria').value,
  idioma: document.getElementById('idioma').value,
  link: document.getElementById('link').value,
  anotacao: document.getElementById('anotacao').value
});

  document.querySelectorAll('.excluir').forEach((botao) => {
    botao.addEventListener('click', () => {
      livros.splice(Number(botao.dataset.indice), 1);
      salvarLivros();
      desenharLivros();
    });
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