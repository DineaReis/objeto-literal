const aluno = {
  nome: "João",
  notas: [8, 7, 9, 10],

  calcularMedia() {
    const soma = this.notas.reduce((total, nota) => total + nota, 0);
    return soma / this.notas.length;
  }
};

// Utilizando desestruturação para acessar o nome
const { nome } = aluno;

console.log("Nome do aluno:", nome);

// Calculando a média
console.log("Média:", aluno.calcularMedia());

// Utilizando o operador spread para adicionar uma nova nota
const novasNotas = [...aluno.notas, 8.5];

console.log("Notas originais:", aluno.notas);
console.log("Notas atualizadas:", novasNotas);