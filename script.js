console.log("O JavaScript está funcionando!");

// botão comprar
let botoesComprar = document.querySelectorAll(".comprarBtn");

botoesComprar.forEach(function(botao) {
    botao.addEventListener("click", function() {
        alert("Produto adicionado ao carrinho!");
    });
});

// botão ver produtos
let botaoProdutos = document.querySelector("#verProdutos");
let produtos = document.querySelector("#produtos");

botaoProdutos.addEventListener("click", function() {

    if (produtos.style.display === "none" || produtos.style.display === "") {
        produtos.style.display = "block";
    } else {
        produtos.style.display = "none";
    }

});
// cadastro
let botaoCadastro = document.querySelector("#cadastrarBtn");
let mensagem = document.querySelector("#mensagemCadastro");

botaoCadastro.addEventListener("click", function() {

    let nome = document.querySelector("#nome").value;
    let email = document.querySelector("#email").value;

    if (nome === "" || email === "") {
        mensagem.textContent = "Preencha todos os campos!";
        mensagem.style.color = "red";
    } else {
        mensagem.textContent = "Cadastro realizado com sucesso!";
        mensagem.style.color = "green";
    }

});
let botaoPagar = document.querySelector("#pagarBtn");
let mensagemPagamento = document.querySelector("#mensagemPagamento");

botaoPagar.addEventListener("click", function() {

    let opcao = document.querySelector('input[name="pagamento"]:checked');

    if (!opcao) {
        mensagemPagamento.textContent = "Escolha uma forma de pagamento!";
        mensagemPagamento.style.color = "red";
    } else if (opcao.value === "pix") {
        mensagemPagamento.textContent = "Pagamento via Pix selecionado!";
        mensagemPagamento.style.color = "green";
    } else {
        mensagemPagamento.textContent = "Pagamento no cartão selecionado!";
        mensagemPagamento.style.color = "green";
    }

});