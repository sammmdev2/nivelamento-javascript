/*

Alguns lembretes sobre variáveis:

1. Tipos de variáveis
- Valor fixo: const
- Valor mutável: let
- legado: var


2.
Tipo	                                     Exemplo	                                     Uso comum
String	"""texto"""	Nomes, mensagens        Number	42, 3.14	                           Cálculos, idades
Boolean	true, false	Condições, flags        null	null	                               Vazio intencional
undefined	                                undefined	                                  Valor não atribuído



2.1
- array = const array = [1, 2 , 3 ] ; // definição base de um array

- Adicionar um elemento no final do array utiliza-se o array.push(4); // resultado: [1, 2, 3, 4]
.shift é utilizado para remoção do primeiro elemento do array, ou seja, array.shift(); // resultado: [2, 3 , 4 ];

- Objeto:
const pessoa = 
{
    nome: "Samir";
    idade: 18;
    ativo: true;
}

console.log(pessoa.nome); -> Dessa maneira acessa dentro da variável pessoa o objeto nome. Assim para os demais casos


switch usado para quando existem múltiplas condições de uma MESMA VARIÁVEL
while usado enquanto condição for verdadeira ela continua sendo executada até o final do loop.


---- Exemplo: retornar o dobro de um número ----

const dobro = (numero) => numero * 2;
console.log(dobro(5));


Ponto-chave:
Não usamos a palavra function
Quando há apenas uma linha, o return é automático


Callback (introdução)
Uma função pode ser passada como parâmetro para outra função.
Isso é chamado de callback.
Exemplo simples
function processar(callback) {
  console.log("Processando...");
  callback();
}
processar(() => console.log("Finalizado!"));


Função assíncrona (introdução)
Funções assíncronas lidam com operações que demoram, como buscar dados.
Exemplo básico
async function pegarDados() {
  return "Dados recebidos!";
}
pegarDados().then(console.log);
Ideia principal:
async indica que a função retorna uma promessa
.then() recebe o resultado quando a função termina

*/

const hello = "Hello, World";
console.log(hello);
// teste de commit