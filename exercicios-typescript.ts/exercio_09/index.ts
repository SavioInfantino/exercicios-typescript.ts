type ApiResponse<T> = {
    sucesso: boolean;
    dados: T | null;
    erro: string | null;
};

interface Usuario {
    id: number;
    nome: string;
    email: string;
}

function buscarUsuarios(): ApiResponse<Usuario[]> {
    return {
        sucesso: true,
        dados: [
            { id: 1, nome: "João Silva", email: "joao.silva@exemplo.com" },
            { id: 2, nome: "Maria Oliveira", email: "maria.oliveira@exemplo.com" }
        ],
        erro: null
    };
}
