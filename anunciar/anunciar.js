const formularioAnuncio = document.getElementById("form-anuncio");

document.getElementById("ano").max = new Date().getFullYear();

formularioAnuncio.addEventListener("submit", function (evento) {
    evento.preventDefault();
    if (!validarFormulario(formularioAnuncio, "retorno-anuncio")) {
        return;
    }
    const anuncio = {
        id: "anuncio-" + Date.now(),
        nome: document.getElementById("nome").value,
        categoria: document.getElementById("categoria").value,
        marca: document.getElementById("marca").value,
        ano: Number(document.getElementById("ano").value),
        condicao: document.getElementById("condicao").value,
        preco: Number(document.getElementById("preco").value),
        cidade: document.getElementById("cidade").value,
        uf: document.getElementById("uf").value,
        descricao: document.getElementById("descricao").value,
        imagem: "../produtos/sem-imagem.svg"
    };
    let anuncios;
    try {
        anuncios = lerAnuncios();
        for (let i = 0; i < anuncios.length; i++) {
            if (!anuncioCompleto(anuncios[i])) {
                throw new Error("Anúncio inválido.");
            }
        }
    } catch {
        mostrarMensagem("retorno-anuncio", "Falha ao ler os anúncios anteriores. Os dados foram preservados. Confira o armazenamento do navegador antes de tentar novamente.", true);
        return;
    }
    anuncios.push(anuncio);
    try {
        localStorage.setItem("mekkaAnuncios", JSON.stringify(anuncios));
    } catch {
        mostrarMensagem("retorno-anuncio", "Não foi possível salvar. Confira se o armazenamento do navegador está permitido e tem espaço livre.", true);
        return;
    }
    formularioAnuncio.reset();
    document.getElementById("ver-anuncio").href = "../produto/produto.html?id=" + encodeURIComponent(anuncio.id);
    document.getElementById("anuncio-criado").hidden = false;
    document.getElementById("anuncio-criado").focus();
});

formularioAnuncio.addEventListener("reset", function () {
    document.getElementById("retorno-anuncio").hidden = true;
    document.getElementById("anuncio-criado").hidden = true;
});

formularioAnuncio.querySelector('button[type="submit"]').disabled = false;
