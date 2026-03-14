interface Aluno {
    nome: string;
    curso: string;
    notas: number[];
}

function calcularMediaAluno(aluno: Aluno): number {
    if (aluno.notas.length === 0) return 0;

    const soma = aluno.notas.reduce((acumulador, nota) => acumulador + nota, 0);
    return soma / aluno.notas.length;
}

function situacaoAluno(aluno: Aluno): string {
    const media = calcularMediaAluno(aluno);

    if (media >= 7) {
        return `O aluno ${aluno.nome} do curso de ${aluno.curso} está Aprovado com média ${media.toFixed(2)}.`;
    } else {
        return `O aluno ${aluno.nome} do curso de ${aluno.curso} está Reprovado com média ${media.toFixed(2)}.`;
    }
}
