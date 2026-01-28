// =======================
// DADOS DOS PRODUTOS (20)
// =======================
const produtosDisponiveis = [
  // 🧃 Sucos Naturais
  { id: 1, nome: "Suco de Laranja", preco: 8, imagem: "imagens/laranja.jpg", categoria: "Sucos Naturais" },
  { id: 2, nome: "Suco de Limão", preco: 7, imagem: "imagens/limao.jpg", categoria: "Sucos Naturais" },
  { id: 3, nome: "Suco de Abacaxi", preco: 9, imagem: "imagens/abacaxi.jpg", categoria: "Sucos Naturais" },
  { id: 4, nome: "Suco de Manga", preco: 10, imagem: "imagens/manga.jpg", categoria: "Sucos Naturais" },
  { id: 5, nome: "Suco de Melancia", preco: 8, imagem: "imagens/melancia.jpg", categoria: "Sucos Naturais" },

  // 🍓 Sucos Mistos
  { id: 6, nome: "Morango com Banana", preco: 12, imagem: "imagens/morango-banana.jpg", categoria: "Sucos Mistos" },
  { id: 7, nome: "Abacaxi com Hortelã", preco: 11, imagem: "imagens/abacaxi-hortela.jpg", categoria: "Sucos Mistos" },
  { id: 8, nome: "Laranja com Cenoura", preco: 10, imagem: "imagens/laranja-cenoura.jpg", categoria: "Sucos Mistos" },
  { id: 9, nome: "Morango com Laranja", preco: 11, imagem: "imagens/morango-laranja.jpg", categoria: "Sucos Mistos" },
  { id: 10, nome: "Manga com Maracujá", preco: 12, imagem: "imagens/manga-maracuja.jpg", categoria: "Sucos Mistos" },

  // 🥬 Detox
  { id: 11, nome: "Detox Verde", preco: 14, imagem: "imagens/detox-verde.jpg", categoria: "Detox" },
  { id: 12, nome: "Energia Tropical", preco: 15, imagem: "imagens/energia.jpg", categoria: "Detox" },
  { id: 13, nome: "Imunidade Power", preco: 16, imagem: "imagens/imunidade.jpg", categoria: "Detox" },
  { id: 14, nome: "Detox Vermelho", preco: 15, imagem: "imagens/detox-vermelho.jpg", categoria: "Detox" },
  { id: 15, nome: "Detox Amarelo", preco: 14, imagem: "imagens/detox-amarelo.jpg", categoria: "Detox" },

  // 🥤 Vitaminas
  { id: 16, nome: "Vitamina de Banana", preco: 13, imagem: "imagens/vitamina-banana.jpg", categoria: "Vitaminas" },
  { id: 17, nome: "Vitamina de Morango", preco: 14, imagem: "imagens/vitamina-morango.jpg", categoria: "Vitaminas" },
  { id: 18, nome: "Vitamina de Abacate", preco: 15, imagem: "imagens/vitamina-abacate.jpg", categoria: "Vitaminas" },
  { id: 19, nome: "Vitamina de Mamão", preco: 13, imagem: "imagens/vitamina-mamao.jpg", categoria: "Vitaminas" },
  { id: 20, nome: "Vitamina Tropical", preco: 16, imagem: "imagens/vitamina-tropical.jpg", categoria: "Vitaminas" }
];

// =======================
// CARRINHO (localStorage)
// =======================
let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

// =======================
// RENDERIZAR PRODUTOS
// =======================
function renderizarProdutos() {
  const container = document.getElementById("produtos");
  container.innerHTML = "";

  produtosDisponiveis.forEach(produto => {
    container.innerHTML += `
      <div class="produto">
        <img src="${produto.imagem}" alt="${produto.nome}">
        <h3>${produto.nome}</h3>
        <p>${produto.categoria}</p>
        <p>R$ ${produto.preco.toFixed(2)}</p>
        <button onclick="adicionarAoCarrinho(${produto.id})">
          Adicionar
        </button>
      </div>
    `;
  });
}

// =======================
// ADICIONAR AO CARRINHO
// =======================
function adicionarAoCarrinho(id) {
  const produto = produtosDisponiveis.find(p => p.id === id);
  const item = carrinho.find(p => p.id === id);

  if (item) {
    item.quantidade++;
  } else {
    carrinho.push({ ...produto, quantidade: 1 });
  }

  atualizarCarrinho();
}

// =======================
// AUMENTAR / DIMINUIR
// =======================
function aumentar(id) {
  carrinho.find(p => p.id === id).quantidade++;
  atualizarCarrinho();
}

function diminuir(id) {
  const item = carrinho.find(p => p.id === id);

  if (item.quantidade > 1) {
    item.quantidade--;
  } else {
    carrinho = carrinho.filter(p => p.id !== id);
  }

  atualizarCarrinho();
}

// =======================
// REMOVER ITEM
// =======================
function remover(id) {
  carrinho = carrinho.filter(p => p.id !== id);
  atualizarCarrinho();
}

// =======================
// SALVAR + RENDERIZAR
// =======================
function atualizarCarrinho() {
  localStorage.setItem("carrinho", JSON.stringify(carrinho));
  renderizarCarrinho();
}

// =======================
// RENDERIZAR CARRINHO
// =======================
function renderizarCarrinho() {
  const container = document.getElementById("carrinho-container");
  const totalContainer = document.getElementById("total-container");

  if (carrinho.length === 0) {
    container.innerHTML = "<p>Seu carrinho está vazio.</p>";
    totalContainer.style.display = "none";
    return;
  }

  let total = 0;

  container.innerHTML = carrinho.map(item => {
    const subtotal = item.preco * item.quantidade;
    total += subtotal;

    return `
      <div class="item-carrinho">
        <img src="${item.imagem}">
        <strong>${item.nome}</strong>
        <p>R$ ${item.preco.toFixed(2)}</p>

        <div class="controle-quantidade">
          <button onclick="diminuir(${item.id})">−</button>
          <span>${item.quantidade}</span>
          <button onclick="aumentar(${item.id})">+</button>
        </div>

        <p>Subtotal: R$ ${subtotal.toFixed(2)}</p>
        <button onclick="remover(${item.id})">Remover</button>
      </div>
    `;
  }).join("");

  document.getElementById("total").innerText = total.toFixed(2);
  totalContainer.style.display = "block";
}

// =======================
// INICIALIZAR
// =======================
renderizarProdutos();
renderizarCarrinho();
