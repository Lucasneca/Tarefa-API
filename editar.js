async function obterProduto() {
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id');
    const form = document.getElementById('form-editar');
    form.addEventListener('submit', requisicaoEditarProduto);
    if (id) {
        const response = await fetch(`http://localhost:3000/products/${id}`);
        const produto = await response.json();
        const avaliacao = document.getElementById('avaliacao');
        document.getElementById('nome').value = produto.name;
        document.getElementById('categorias').value = produto.category;
        document.getElementById('descricao').value = produto.description;
        document.getElementById('preco').value = produto.price;
        document.getElementById('imagem-produto').value = produto.image;  
        avaliacao.value = produto.rating?.toString() || '';
    }
}

document.addEventListener('DOMContentLoaded', obterProduto);

async function requisicaoEditarProduto(event) {
    event.preventDefault();
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id');

    if (id) {
        try {
            const payload = {
                name: document.getElementById('nome').value,
                category: document.getElementById('categorias').value,
                description: document.getElementById('descricao').value,
                price: parseFloat(document.getElementById('preco').value),
                image: document.getElementById('imagem-produto').value,
                rating: parseFloat(document.getElementById('avaliacao').value)
            };
            const response = await fetch(`http://localhost:3000/products/${id}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            });
        } catch (error) {
            console.error(error);
        }
    }
    event.target.reset();
}


