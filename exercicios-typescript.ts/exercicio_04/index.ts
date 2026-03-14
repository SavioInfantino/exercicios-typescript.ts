interface Produto {
    id: number;
    nome: string;
    preco: number;
    descricao?: string;
}

function formatarProduto(produto: Produto): string {
    let resultado = `Produto ${produto.id}: ${produto.nome} - R$ ${produto.preco.toFixed(2)}`;
    if (produto.descricao) {
        resultado += ` (${produto.descricao})`;
    }
    return resultado;
}
