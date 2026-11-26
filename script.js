
let carrinho = [];
let cupomAtivo = false;

const iconeCarrinho = document.getElementById("icone-carrinho");
const painelCarrinho = document.getElementById("carrinho");
const itensCarrinho = document.getElementById("itens-carrinho");

 function calcularSubtotal() {

    let subtotal = 0;

    carrinho.forEach(function(item) {
        subtotal += item.preco * item.quantidade;
    });

    return subtotal;

}

 function calcularFrete() {

    if (carrinho.length === 0 || cupomAtivo) {
        return 0;
    }

    return 20;

}

 function atualizarCarrinho() {

    itensCarrinho.innerHTML = "";

    let quantidadeItens = 0;

    carrinho.forEach(function(item) {

        quantidadeItens += item.quantidade;

        itensCarrinho.innerHTML += `
            <div class="item-carrinho">
                <p>${item.nome} (${item.quantidade})</p>
                <button class="remover-item" data-nome="${item.nome}">X</button>
            </div>
        `;

    });

     document.getElementById("quantidade-carrinho").textContent = quantidadeItens;

     const subtotal = calcularSubtotal();
    const frete = calcularFrete();
    const total = subtotal + frete;

     document.getElementById("subtotal").textContent =
        "SUBTOTAL: R$ " + subtotal.toFixed(2).replace(".", ",");

     if (carrinho.length === 0) {

        document.getElementById("frete").textContent = "FRETE: R$ 0,00";

    } else if (cupomAtivo) {

        document.getElementById("frete").textContent = "FRETE: GRÁTIS";

    } else {

        document.getElementById("frete").textContent = "FRETE: R$ 20,00";

    }

     document.getElementById("total").textContent =
        "TOTAL: R$ " + total.toFixed(2).replace(".", ",");

}

 itensCarrinho.addEventListener("click", function(event) {

    const botao = event.target.closest(".remover-item");

    if (!botao) {
        return;
    }

    const nome = botao.dataset.nome;

    const item = carrinho.find(function(produto) {
        return produto.nome === nome;
    });

    if (item) {

        item.quantidade--;

        if (item.quantidade === 0) {

            carrinho = carrinho.filter(function(produto) {
                return produto.nome !== nome;
            });

        }

    }

    atualizarCarrinho();

});

 const botoesAdicionar = document.querySelectorAll(".adicionar-carrinho");

botoesAdicionar.forEach(function(botao) {

    botao.addEventListener("click", function() {

        const jogo = botao.closest(".jogo");

        const nome = jogo.dataset.nome;
        const preco = Number(jogo.dataset.preco);

        const item = carrinho.find(function(produto) {
            return produto.nome === nome;
        });

        if (item) {

            item.quantidade++;

        } else {

            carrinho.push({
                nome: nome,
                preco: preco,
                quantidade: 1
            });

        }

        atualizarCarrinho();

    });

});

 const botaoCupom = document.getElementById("aplicar-cupom");

botaoCupom.addEventListener("click", function() {

    const codigo = document.getElementById("codigo-cupom").value.trim().toUpperCase();

    const mensagem = document.getElementById("mensagem-cupom");

    if (codigo === "FRETEGRATIS") {

        cupomAtivo = true;

        mensagem.textContent = "Parabéns! Você ganhou frete grátis!";
        mensagem.style.color = "blue";

    } else {

        cupomAtivo = false;

        mensagem.textContent = "Cupom inválido!";
        mensagem.style.color = "red";

    }

    atualizarCarrinho();

});

 iconeCarrinho.addEventListener("click", function() {

    if (getComputedStyle(painelCarrinho).display === "none") {
        painelCarrinho.style.display = "block";
    } else {
        painelCarrinho.style.display = "none";
    }

});

 const botaoCompra = document.getElementById("finalizar-compra");

botaoCompra.addEventListener("click", function() {

     if (carrinho.length === 0) {

        alert("Seu carrinho está vazio!");

        return;

    }
 
     const subtotal = calcularSubtotal();
    const frete = calcularFrete();
    const total = subtotal + frete;

     const confirmar = confirm(
        "RESUMO DA SUA COMPRA:\n\n" +
        "Subtotal: R$ " + subtotal.toFixed(2).replace(".", ",") + "\n" +
        "Frete: " + (frete === 0 ? "GRÁTIS" : "R$ 20,00") + "\n" +
        "TOTAL: R$ " + total.toFixed(2).replace(".", ",") +
        "\n\nDeseja confirmar esta compra?" +
        "\n\nNenhum pagamento real será realizado."
    );

    if (confirmar) {

        alert(
            "A Games Store é muito feliz em ter você como cliente!" +
            "\n\nSua compra simulada foi concluída com sucesso!"
        );

         carrinho = [];
        cupomAtivo = false;

        document.getElementById("codigo-cupom").value = "";
        document.getElementById("mensagem-cupom").textContent = "";

        atualizarCarrinho();

    }

});

 const historiasJogos = {

    "Mortal Kombat": "Embarque em uma batalha entre guerreiros de diferentes reinos, que disputam o destino de seus mundos.",

    "GTA VI (LANÇAMENTO)": "Após quase 13 anos de espera, a Rockstar Games lança o tão aguardado GTA VI, prometendo uma experiência de mundo aberto ainda mais imersiva e cheia de ação.",

    "Assassin's Creed Mirage": "Acompanhe Basim em sua jornada pelas ruas de Bagdá, descobrindo os segredos dos Assassinos.",

    "The Last of Us": "Em um mundo devastado por uma infecção, Joel e Ellie precisam lutar para continuarem vivos.",

    "Resident Evil 7": "Ethan Winters procura sua esposa desaparecida e acaba enfrentando criaturas horripilantes.",

    "WWE 2k25": "Entre no universo do wrestling e participe de combates intensos com grandes estrelas da WWE."

};

 const imagensJogos = document.querySelectorAll(".imagem-jogo");

imagensJogos.forEach(function(imagem) {

    imagem.addEventListener("click", function() {

        const jogo = imagem.closest(".jogo");
        const nome = jogo.dataset.nome;

        document.getElementById("titulo-historia").textContent = nome;

        document.getElementById("texto-historia").textContent =
            historiasJogos[nome];

        document.getElementById("janela-historia").style.display = "flex";

    });

});

 const fecharHistoria = document.getElementById("fechar-historia");

fecharHistoria.addEventListener("click", function() {

    document.getElementById("janela-historia").style.display = "none";

});

 atualizarCarrinho();
