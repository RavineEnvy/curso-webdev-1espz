// console.log("mensagem") - mensagem no console
// console.info("informação") - semelhante a console.log mas com direfença na semântica
// concole.warn("aviso") - aparece destacado como um aviso importante no console
// console. error("erro") - aparece destacado como erro no console

// -----------------------------------------------------------

console.table([
    {
        id: 1, tarefa: "estudarJS"
    },
    {
        id: 2, tarefa: "Praticar código"
    }
]);

// Cria uma tabela com IDs e descrições exibidas no console.

console.group("grupo de logs");

console.log("log 1");
console.log("log 2");
console.log("log 3");

console.groupEnd();

// cria um grupo de log para serem exibidos juntos

console.time("Timer")

let casa = "";

if (casa == "casa"){
    console.log("casa");
}

console.timeEnd("Timer");

// Aparece um timer no console que mostrar o tempo que demora pra uma aplicação acontecer.

// comentário de uma linha  -->//

// Também posso usar o /* para abrir o começo do comentário e */ para fechar o comentário.


let usarName = "Guilherme";
console.log("nome = " + usarName + " tipo: " + typeof(usarName));


let numeroTeste = 12;
console.log("número = " + numeroTeste + " tipo: " + typeof(numeroTeste));


let isCompleted = false
console.log("isCompleted = " + isCompleted + " tipo: " + typeof(isCompleted));

let semValor;
console.log("semValor = " + semValor + " tipo: " + typeof(semValor));

let nulo = null;
console.log("nulo = " + nulo + " tipo: " + typeof(nulo));

let uniqueID = Symbol("id");
console.log(typeof(uniqueID));
console.log(uniqueID);

let bigNumero = 9999999999999999999999999n;
console.log("bigNumero = " + bigNumero + " tipo: " + typeof(bigNumero));

/*
let task = {
// Propriedade 1
  id: 1,
// Propriedade 2
  title: "Aprender JavaScript",
// Propriedade 3
  completed: false,
// Propriedade 4
  assignee: {
// name = id e "João" = valor
    name: "João",
    email: "joao@example.com"
  },
  toggleComplete() {
    this.completed = !this.completed;
  }
};
*/

let tasks = [
{
  id: 1,
  title: "Aprender JavaScript",
  completed: false,
  assignee: {
    name: "João",
    email: "joao@example.com"
  },
  toggleComplete() {
    this.completed = !this.completed;
  }
},
{
    id: 2,
  title: "Aprender Python",
  completed: false,
  assignee: {
    name: "Guilherme",
    email: "guiga@example.com"
  },
  toggleComplete() {
    this.completed = !this.completed;
  }
}]

console.table(tasks);

let hoje = new Date();
console.log(hoje);

let amanha = new Date("o3-18-2026");
console.log(amanha);

let pattern = /^\+55\(\d{2}\)\d{4,5}\-\d{4}$/;
console.log(pattern.test("+55(11)92299-0899")); // true
console.log(pattern.test("+55(11)2299-0299"));  // true


//conversão de string pra texto.
console.log(Number("42"));

console.log(Boolean("texto"));
console.log(Boolean(""));


let a = 10;
let b = 3;

console.log( a + b ); //faz a soma

let contador1 = 0;
let contador2 = 0;

console.log(++contador1);
console.log(++contador1);

console.log(contador2++);
console.log(contador2++);

let x = 10

x +=5; // x = 15
x -+ 3; // x = 7
x *= 2; // x = 20
x **= 3; // x = 0 (x elevado a 0 é 0)
//-------------------------------------------------------------------------------
function textoNaTela(id, texto){
    let campo = document.getElementById(id);
    campo.innerHTML = texto;
}

textoNaTela("titulo", "Aula de JavaScript");
textoNaTela("paragrafo", "Entendendo Consoles");


let numero = calcularNumeroAleatorio();

function calcularNumeroAleatorio(){
    let gerarNumero = parseInt(Math.random() * 10 + 1);
    console.log(gerarNumero);
    return gerarNumero;
}