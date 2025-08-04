async function adicionarProduto(event) {
    event.preventDefault();
    const form = document.getElementById('form-produto');
    const payload = {
        name: form.name.value,
        category: form.category.value,
        description: form.description.value,
        price: parseFloat(form.price.value),
        image: form.imagem.value,
        rating: parseFloat(form.rating.value)
    };

    try {
        const response = await fetch('http://localhost:3000/products', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        });
        if (response.ok) {
            alert('Produto adicionado com sucesso!');
            form.reset();
        } else {
            alert('Erro ao adicionar produto.');
        }
    } catch (error) {
        console.error('Erro:', error);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('form-produto');
    form.addEventListener('submit', adicionarProduto);
});
