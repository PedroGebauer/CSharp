// estatistica.js

const Estatistica = {
    // Cálculo de Média
    media: (arr) => {
        if (arr.length === 0) return 0;
        const soma = arr.reduce((acc, val) => acc + val, 0);
        return soma / arr.length;
    },

    // Cálculo de Mediana
    mediana: (arr) => {
        if (arr.length === 0) return 0;
        const ordenado = [...arr].sort((a, b) => a - b);
        const meio = Math.floor(ordenado.length / 2);
        
        if (ordenado.length % 2 !== 0) {
            return ordenado[meio];
        }
        return (ordenado[meio - 1] + ordenado[meio]) / 2.0;
    },

    // Cálculo de Desvio Padrão (Amostral)
    desvioPadrao: (arr) => {
        if (arr.length <= 1) return 0;
        const med = Estatistica.media(arr);
        const variancia = arr.reduce((acc, val) => acc + Math.pow(val - med, 2), 0) / (arr.length - 1);
        return Math.sqrt(variancia);
    }
};

// Exemplo de uso:
const conjuntoDeDados = [12, 15, 20, 25, 30];
console.log("Média:", Estatistica.media(conjuntoDeDados)); // 20.4
console.log("Mediana:", Estatistica.mediana(conjuntoDeDados)); // 20
console.log("Desvio Padrão:", Estatistica.desvioPadrao(conjuntoDeDados)); // 7.30
