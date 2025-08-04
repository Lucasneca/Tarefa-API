
const produtosContainer = document.querySelector('.produtos-container');
const paginaSpan = document.getElementById('pagina-atual');
let paginaAtual = 1;
const limitePorPagina = 6;

function carregarProdutos(pagina = 1) {
    fetch(`http://localhost:3000/products?_limit=${limitePorPagina}&_page=${pagina}`)
        .then(res => res.json())
        .then(produtos => {
            produtosContainer.innerHTML = '';
            produtos.forEach(prod => {
                produtosContainer.innerHTML += `
                    <div class="card-produto">
                        <div class="card-header">
                        <span class="nota">${prod.rating} <img src="img/estrela.png" alt="estrela" class="icone-nota" /></span>
                        <div class="icones">
                            <div class="icone-container excluir">
                                <img src="img/lixeira.png" alt="excluir" class="icone excluir" onclick="excluirProduto(${prod.id})" />
                            </div>
                            <div class="icone-container editar">
                                <img src="img/canetaEditar.png" alt="editar" class="icone editar" onclick="editarProduto(${prod.id})" />
                            </div>
                        </div>
                    </div>
                    <img class="imagem-produto" src="${prod.image.includes("placeholder") ? "./img/camisa.png" : prod.image}" alt="${prod.name}">
                    <div class="card-conteudo">
                        <h2 class="nome">${prod.name}</h2>
                        <p class="categoria">${prod.category}</p>
                        <p class="descricao">${prod.description}</p>
                        <p class="preco">R$ ${prod.price.toFixed(2).replace('.', ',')}</p>
                    </div>
                </div>
            `;
            });
        });

    paginaSpan.textContent = pagina;
    paginaAtual = pagina;
}

function proximaPagina() {
    carregarProdutos(paginaAtual + 1);
}

function paginaAnterior() {
    if (paginaAtual > 1) {
        carregarProdutos(paginaAtual - 1);
    }
}

function excluirProduto(id) {
    if (confirm('Tem certeza que deseja excluir?')) {
        fetch(`http://localhost:3000/products/${id}`, {
            method: 'DELETE'
        })
            .then(() => carregarProdutos(paginaAtual)).catch(error => {
                console.error('Erro ao excluir produto:', error);

            })
    }
}
function editarProduto(id) {
    window.location.href = `editar.html?id=${id}`;

}


carregarProdutos();

