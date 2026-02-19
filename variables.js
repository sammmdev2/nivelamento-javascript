// Exercícios nivelamento JavaScript - Variáveis

/* 
1.0 Crie um script que declare as seguintes variáveis:  

- nome (string com seu nome completo).  
- idade (número inteiro).  
- aprovado (boolean indicando se você está aprovado em um curso fictício).  
- notas (array com três números representando notas de provas).  
- usuario (objeto com email e senha como propriedades).  

Imprima todas as variáveis no console e explique a diferença entre null e undefined em comentários. 

*/ 

const name = "Samir";
const age = 18;
const approved = true;
const grades = [9.5, 8.7, 9.8];
const user =
{
    email: "samir@example.com",
    password: "123password",
}

console.log(name);
console.log(age);
console.log(`You're approved?: ${approved}`);
console.log(grades);
console.log(`User email: ${user.email}, User password: ${user.password}`);

/* Utilizar o null em uma variável é quando intencionalmente o usuário determina que a variável não tenha valor, 
   dessa maneira a atribuição indica que ela existe porém está definida com o VALOR NULO, sendo seu atributo vazio.

 Já o undefined é quando uma variável é declarrada porém não foi atribuído nenhum tipo de valor a ela, seu atributo é indefinido 
*/

/*
2.0 Crie duas variáveis:  
- valorNulo intencionalmente definida como null.  
- valorIndefinido declarada sem atribuição.  
Faça uma condicional que verifica se cada variável é null ou undefined e imprima o resultado.  
*/

const nullValue = null;
let undefinedValue;

// ao invés de utilizar 4 operadores para validar para uma variável duas condições( null / undefined) utilizei o operador lógico OR para validar simultaneamente em uma mesma linha de código
if (nullValue == null || nullValue == undefined)
{
    console.log(`The variable nullValue is: ${nullValue}`);
}

if (undefinedValue == null || undefinedValue == undefined)
{
    console.log(`The variable undefinedValue is: ${undefinedValue}`);
}

