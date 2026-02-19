var produtos = [
    {
        id: 1,
        nome: "iPhone 15",
        preco: 5999.0,
        categoria: "Eletrônicos",
        emEstoque: true,
    },
    {
        id: 2,
        nome: "Cabo HDMI",
        preco: 39.9,
        categoria: "Eletrônicos",
        emEstoque: false,
    },
    {
        id: 3,
        nome: "Tênis Running Pro",
        preco: 349.9,
        categoria: "Esportes",
        emEstoque: true,
    },
    {
        id: 4,
        nome: "Mochila Urbana",
        preco: 189.9,
        categoria: "Acessórios",
        emEstoque: false,
    },
    {
        id: 5,
        nome: "Fone Bluetooth",
        preco: 229.9,
        categoria: "Eletrônicos",
        emEstoque: true,
    },
];
function exibirProduto(produto) {
    var precoFormatado = produto.preco.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    });
    var status = produto.emEstoque ? "✅ disponível" : "❌ indisponível";
    return "[".concat(produto.categoria, "] ").concat(produto.nome, " - ").concat(precoFormatado, " ").concat(status);
}
console.log("=== Catálogo de Produtos ===\n");
for (var _i = 0, produtos_1 = produtos; _i < produtos_1.length; _i++) {
    var produto = produtos_1[_i];
    console.log(exibirProduto(produto));
}
