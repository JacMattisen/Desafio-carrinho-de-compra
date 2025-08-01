const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

//  "carrinho" será uma lista simples de produtos
// Cada produto será um objeto: { nome, preco, quantidade }
let carrinho = [];

// Função para mostrar o menu
function mostrarMenu() {
  console.log("\n=== Carrinho de Compras ===");
  console.log("1 - Adicionar produto");
  console.log("2 - Remover produto");
  console.log("3 - Atualizar quantidade");
  console.log("4 - Ver carrinho");
  console.log("5 - Sair");

  rl.question("Escolha uma opção: ", (opcao) => {
    if (opcao === "1") {
      adicionarProduto();
    } else if (opcao === "2") {
      removerProduto();
    } else if (opcao === "3") {
      atualizarQuantidade();
    } else if (opcao === "4") {
      mostrarCarrinho();
    } else if (opcao === "5") {
      console.log("Obrigado por usar o sistema! Até mais!");
      rl.close();
    } else {
      console.log("Opção inválida. Tente novamente.");
      mostrarMenu();
    }
  });
}

function adicionarProduto() {
  rl.question("Nome do produto: ", (nome) => {
    rl.question("Preço do produto: ", (preco) => {
      rl.question("Quantidade: ", (quantidade) => {
        // Converter preço e quantidade para números
        preco = parseFloat(preco.replace(",", "."));
        quantidade = parseInt(quantidade);

        if (!nome || isNaN(preco) || isNaN(quantidade)) {
          console.log("Entrada inválida. Tente novamente.");
          mostrarMenu();
          return;
        }

        // Verificar se produto já existe no carrinho
        const produtoExistente = carrinho.find(
          (p) => p.nome.toLowerCase() === nome.toLowerCase()
        );
        if (produtoExistente) {
          produtoExistente.quantidade += quantidade;
        } else {
          carrinho.push({ nome, preco, quantidade });
        }

        console.log(`Produto "${nome}" adicionado!`);
        mostrarMenu();
      });
    });
  });
}

function removerProduto() {
  rl.question("Nome do produto para remover: ", (nome) => {
    const index = carrinho.findIndex(
      (p) => p.nome.toLowerCase() === nome.toLowerCase()
    );

    if (index >= 0) {
      carrinho.splice(index, 1);
      console.log(`Produto "${nome}" removido.`);
    } else {
      console.log("Produto não encontrado.");
    }
    mostrarMenu();
  });
}

function atualizarQuantidade() {
  rl.question("Nome do produto para atualizar quantidade: ", (nome) => {
    rl.question("Nova quantidade: ", (quantidade) => {
      quantidade = parseInt(quantidade);
      if (isNaN(quantidade)) {
        console.log("Quantidade inválida.");
        mostrarMenu();
        return;
      }

      const produto = carrinho.find(
        (p) => p.nome.toLowerCase() === nome.toLowerCase()
      );

      if (produto) {
        if (quantidade <= 0) {
          // Remove produto se quantidade for zero ou negativa
          carrinho = carrinho.filter(
            (p) => p.nome.toLowerCase() !== nome.toLowerCase()
          );
          console.log(`Produto "${nome}" removido por quantidade zero.`);
        } else {
          produto.quantidade = quantidade;
          console.log(
            `Quantidade do produto "${nome}" atualizada para ${quantidade}.`
          );
        }
      } else {
        console.log("Produto não encontrado.");
      }

      mostrarMenu();
    });
  });
}

function mostrarCarrinho() {
  if (carrinho.length === 0) {
    console.log("Carrinho vazio.");
  } else {
    console.log("\nProdutos no carrinho:");
    let total = 0;
    let totalItens = 0;

    for (let p of carrinho) {
      const subtotal = p.preco * p.quantidade;
      total += subtotal;
      totalItens += p.quantidade;
      console.log(
        `- ${p.nome} | R$${p.preco.toFixed(2)} | Qtde: ${
          p.quantidade
        } | Subtotal: R$${subtotal.toFixed(2)}`
      );
    }
    console.log(`Total de itens: ${totalItens}`);
    console.log(`Valor total: R$${total.toFixed(2)}`);
  }
  mostrarMenu();
}

// Começa o programa mostrando o menu
mostrarMenu();
