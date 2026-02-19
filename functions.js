// Nivelamento JavaScript - Funções e Escopo

/*
Exercício 1:  
- Crie uma função tradicional converterParaMaiusculas que recebe uma string e retorna ela em maiúsculas.  
- Reescreva-a como arrow function.  
- Declare uma variável mensagem dentro da função e tente acessá-la fora. Explique o erro em comentários.  
*/



function toUpperCaseFunction(str)
{
    return str.toUpperCase();
}

function printString()
{
    const message = "Hello, Wordl!";
    console.log(toUpperCaseFunction(message));
}

printString();

// Reescrevendo a função com duas arrow functions, uma para converter a formatação da string e a outra para imprimir. 

const toUpperCaseArrow = (str) => str.toUpperCase();
const printStringArrow = () => {
    const message = "Hello Arrow Function!";
    console.log(toUpperCaseArrow(message));
}
printStringArrow();

function localVariable()
{
    const localMessage = "This is a local variable.";
    console.log(localMessage);
}

localVariable();
//console.log(localMessage); --> Comentado para evitar erro do console na hora de execução.

/*
C:\Users\sergio\Downloads\2_Ano\CROSS_PLATAFORM_APPLICATION_DEVELOPMENT\nivelamento-javascript\functions.js:40
console.log(localMessage);
            ^

ReferenceError: localMessage is not defined
---------------------------------
EXPLICAÇÃO Do Erro:
O erro está sendo ocasionado pois a variável foi declarada dentro de uma função( localVariable()), ou seja, ao tentar acessa-lá fora da função, não é possível localizá-la
Por conta de ser declarada apenas dentro do escopo, caso a variável fosse declarada fora da função como GLOBAL ela poderia ser acessada diretamente de qualquer trecho de função.

*/

