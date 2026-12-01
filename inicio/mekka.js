const destaques = document.getElementById("destaques");
const produtosEmDestaque = [];

for (let i = 0; i < 8 && i < produtos.length; i++) {
    produtosEmDestaque.push(produtos[i]);
}

mostrarProdutos(produtosEmDestaque, destaques);
