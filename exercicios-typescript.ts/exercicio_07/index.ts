function contarOcorrencias<T>(array: T[], elemento: T): number {
    return array.filter(item => item === elemento).length;
}

// Exemplos de uso
// console.log(contarOcorrencias([1, 2, 2, 3, 2, 4], 2)); // 3
// console.log(contarOcorrencias(['a', 'b', 'a', 'c'], 'a')); // 2
