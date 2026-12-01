function normalizarTexto(texto) {
    const comAcento = "áàâãäåéèêëíìîïóòôõöúùûüçñýÿ";
    const semAcento = "aaaaaaeeeeiiiiooooouuuucnyy";
    texto = texto.toLowerCase();
    let resultado = "";
    for (let i = 0; i < texto.length; i++) {
        let letra = texto[i];
        for (let j = 0; j < comAcento.length; j++) {
            if (letra === comAcento[j]) {
                letra = semAcento[j];
            }
        }
        resultado = resultado + letra;
    }
    return resultado;
}

function compararNomes(a, b) {
    return a.localeCompare(b, "pt-BR");
}

function compararMenorPreco(a, b) {
    return a.preco - b.preco;
}

function compararMaiorPreco(a, b) {
    return b.preco - a.preco;
}

function compararAno(a, b) {
    return b.ano - a.ano;
}

function preencherOpcoes(id, valores) {
    const select = document.getElementById(id);
    const opcoes = [];
    for (let i = 0; i < valores.length; i++) {
        const valor = valores[i];
        let repetido = false;
        for (let j = 0; j < opcoes.length; j++) {
            if (opcoes[j] === valor) {
                repetido = true;
            }
        }
        if (!repetido) {
            opcoes.push(valor);
        }
    }
    opcoes.sort(compararNomes);
    for (let i = 0; i < opcoes.length; i++) {
        const opcao = document.createElement("option");
        opcao.value = opcoes[i];
        opcao.textContent = opcoes[i];
        select.appendChild(opcao);
    }
}

const todosProdutos = obterProdutos();
const filtros = document.getElementById("filtros");

function filtrarProdutos() {
    const busca = normalizarTexto(document.getElementById("busca").value.trim());
    const categoria = document.getElementById("categoria").value;
    const marca = document.getElementById("marca").value;
    const condicao = document.getElementById("condicao").value;
    const localizacao = document.getElementById("localizacao").value;
    const minimo = Number(document.getElementById("preco-minimo").value);
    const campoMaximo = document.getElementById("preco-maximo");
    const maximo = Number(campoMaximo.value);
    const ano = document.getElementById("ano").value;
    const uf = document.getElementById("uf").value;
    const ordem = document.getElementById("ordenacao").value;
    document.getElementById("erro-filtros").hidden = true;

    if (campoMaximo.value !== "" && minimo > maximo) {
        mostrarMensagem("erro-filtros", "O preço mínimo não pode ser maior que o máximo.", true);
        return;
    }

    const resultado = [];
    for (let i = 0; i < todosProdutos.length; i++) {
        const produto = todosProdutos[i];
        const texto = normalizarTexto(produto.nome + " " + produto.marca + " " + produto.categoria);
        const local = produto.cidade + " / " + produto.uf;
        let corresponde = true;
        if (texto.indexOf(busca) === -1) {
            corresponde = false;
        }
        if (categoria !== "" && produto.categoria !== categoria) {
            corresponde = false;
        }
        if (marca !== "" && produto.marca !== marca) {
            corresponde = false;
        }
        if (condicao !== "" && produto.condicao !== condicao) {
            corresponde = false;
        }
        if (localizacao !== "" && local !== localizacao) {
            corresponde = false;
        }
        if (ano !== "" && String(produto.ano) !== ano) {
            corresponde = false;
        }
        if (uf !== "" && produto.uf !== uf) {
            corresponde = false;
        }
        if (produto.preco < minimo) {
            corresponde = false;
        }
        if (campoMaximo.value !== "" && produto.preco > maximo) {
            corresponde = false;
        }
        if (corresponde) {
            resultado.push(produto);
        }
    }

    if (ordem === "menor") {
        resultado.sort(compararMenorPreco);
    } else if (ordem === "maior") {
        resultado.sort(compararMaiorPreco);
    } else if (ordem === "ano") {
        resultado.sort(compararAno);
    }

    mostrarProdutos(resultado, document.getElementById("lista-produtos"));
    let quantidade = resultado.length + " equipamentos encontrados";
    if (resultado.length === 1) {
        quantidade = "1 equipamento encontrado";
    }
    document.getElementById("quantidade").textContent = quantidade;
    document.getElementById("sem-resultados").hidden = resultado.length > 0;
}

if (filtros) {
    const categorias = [];
    const marcas = [];
    const locais = [];
    const anos = [];
    const estados = [];
    for (let i = 0; i < todosProdutos.length; i++) {
        categorias.push(todosProdutos[i].categoria);
        marcas.push(todosProdutos[i].marca);
        locais.push(todosProdutos[i].cidade + " / " + todosProdutos[i].uf);
        anos.push(String(todosProdutos[i].ano));
        estados.push(todosProdutos[i].uf);
    }
    preencherOpcoes("categoria", categorias);
    preencherOpcoes("marca", marcas);
    preencherOpcoes("localizacao", locais);
    preencherOpcoes("ano", anos);
    preencherOpcoes("uf", estados);
    const parametros = new URLSearchParams(window.location.search);
    const buscaUrl = parametros.get("busca");
    if (buscaUrl !== null) {
        document.getElementById("busca").value = buscaUrl;
    }
    filtros.addEventListener("submit", function (evento) {
        evento.preventDefault();
        filtrarProdutos();
    });
    filtros.addEventListener("reset", function (evento) {
        evento.preventDefault();
        const campos = filtros.querySelectorAll("input, select");
        for (let i = 0; i < campos.length; i++) {
            if (campos[i].id === "ordenacao") {
                campos[i].value = "padrao";
            } else {
                campos[i].value = "";
            }
        }
        filtrarProdutos();
    });
    filtrarProdutos();
}
