/* Você tera 3 variáveis. Sendo elas:
1.	Preço do etanol;
2.  Preço da gasolina;
3.  O tipo de combustível que seu carro consome;
4.	Gasto médio de combustível do carro por KM;
5.	Distância em KM da viagem;




//Entrada de dados 
const precoEtanol = 8.60;
const precoGasolina = 5.79;
const tipoDeCombustivel = 'etanol';
const kmPorLitros = 10;
const distanciaEmKm = 100;

//Processamento dos dados 
const litrosConsumidos = distanciaEmKm / kmPorLitros;
//const valorGasto = litrosConsumidos * precoEtanol;
if (tipoDeCombustivel === 'etanol') {
    console.log (valorGasto = litrosConsumidos * precoEtanol);
} else {
    console.log(valorGasto = litrosConsumidos * precoGasolina);
}
//saída dos dados (informação)
console.log(valorGasto);
*/




/*
Faça um algoritmo que dado as 3 notas tiradas por um aluno em um semestre da faculdade calcule e imprima a sua média e a sua classificação conforme a tabela abaixo:media 

Classificação:
- menor que 5, reprovação;
- media entre 5 e 7, recuperação;
- media acima de 7, passou de semestre;


/*Entrada de dados
const nota1 = 2;
const nota2 = 5;
const nota3 = 2;

//Processamento dos dados
let media = ((nota1 + nota2 + nota3) / 3).toFixed(2);
if (media < 5) {
    console.log("reprovado");
} else if (media >= 5 && media <= 7) {
    console.log("está em recuperação");
} else {
    console.log("passou de semestre");
}

//Saída dos dados
console.log(media)
*/

/*function testando (comida) {
    console.log("meu nome é " + comida);
}

testando ("feijao");
*/

//isso aqui é uma estrutura JSON e tudo dentro das chaves são os objetos com suas determinadas chaves e valores
/*
let dadosDoInscrito =  {
    nome: 'João Pedro',
    idade: 23,
    email: 'joaodalimass@gmail.com',
    descricao: function () {
        console.log (`Eu sou o ${this.nome} e minha idade é ${this.idade}`);
    }
}
*/

/*function compararPessoas (p1, p2) {
    if (p1.idade > p2.idade) {
        console.log(`${p1.nome} é mais velho(a) que ${p2.nome}`);
    } else if (p1.idade < p2.idade) {
        console.log (`${p2.nome} é mais velho(a) que ${p1.nome}`);
    } else {
        console.log(`${p1.nome} e ${p2.nome} tem a mesma idade`);
    }
}

const vitor = new Pessoa('Vitor', 25);
const renan = new Pessoa('Renan', 30);

compararPessoas(vitor,renan);
*/

/*
class Pessoa {
    nome;
    peso;
    altura;

    constructor(nome, peso, altura) {
        this.nome = nome;
        this.peso = peso;
        this.altura = altura;
    }

    calcularImc () {
        return this.peso / (this.altura * this.altura);
    }

}

const jose = new Pessoa('José', 70, 1.75);
console.log(jose.calcularImc());
*/

/*
const alunos = ['João', 'Natalia', 'Leticia'];

alunos.shift
console.log(alunos);
*/

/*function teste () {
    
}

teste(); */







/* TODO: Implemente um dicionário de feitiços pré-definido, simule um JSON:
let dicionarioDeFeiticos = {
   Lumus:	'Cria uma luz na ponta da varinha',
   Expelliarmus: 'Desarma o oponente, fazendo com que ele solte o que estiver segurando',
   "Expecto Patronum":	'Invoca um Patrono, uma manifestacao mágica que afasta Dementadores',
   "Wingardium Leviosa":	'Faz objetos levitarem',
   Alohomora:	'Destranca portas e objetos trancados'
}

/* TODO: Adicione uma função buscarFeitico, para buscar a descrição de um feitiço e retornar caso não seja encontado:
function buscarFeitico () {
  return dicionarioDeFeiticos.Alohomora
}


const feitico = gets().trim(); // Removendo espaços extras

print(buscarFeitico(feitico));
/*