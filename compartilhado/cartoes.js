function mostrarProdutos(lista, destino) {
    destino.textContent = "";

    for (let i = 0; i < lista.length; i++) {
        const produto = lista[i];
        const item = document.createElement("li");
        const cartao = document.createElement("article");
        cartao.className = "card-produto";

        const imagem = document.createElement("img");
        imagem.className = "imagem-produto";
        carregarFoto(imagem, produto.imagem);
        imagem.alt = produto.nome;
        imagem.width = 600;
        imagem.height = 400;
        imagem.loading = "lazy";
        cartao.appendChild(imagem);

        const categoria = document.createElement("p");
        categoria.className = "etiqueta";
        categoria.textContent = produto.categoria;
        cartao.appendChild(categoria);

        const nome = document.createElement("h3");
        nome.className = "nome-produto";
        nome.textContent = produto.nome;
        cartao.appendChild(nome);

        const local = document.createElement("p");
        local.className = "local-produto";
        local.textContent = produto.cidade + " · " + produto.uf;
        cartao.appendChild(local);

        const informacoes = document.createElement("p");
        informacoes.className = "info-produto";
        informacoes.textContent = produto.ano + " · " + produto.condicao;
        cartao.appendChild(informacoes);

        const preco = document.createElement("p");
        preco.className = "preco-produto";
        preco.textContent = formatarPreco(produto.preco);
        cartao.appendChild(preco);

        const oferta = document.createElement("a");
        oferta.className = "botao botao-escuro oferta";
        oferta.href = "../produto/produto.html?id=" + encodeURIComponent(produto.id);
        oferta.textContent = "Ver oferta ";
        oferta.setAttribute("aria-label", "Ver oferta: " + produto.nome);

        const seta = document.createElement("span");
        seta.textContent = "↗";
        seta.setAttribute("aria-hidden", "true");
        oferta.appendChild(seta);
        cartao.appendChild(oferta);

        item.appendChild(cartao);
        destino.appendChild(item);
    }
}
