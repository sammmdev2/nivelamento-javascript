// Exercícios nivelamento JavaScript - Estruturas de Controle

/*
1. Escreva um programa que:  
- Use if/else para verificar se um número é positivo, negativo ou zero.  
- Use um loop for para imprimir os números de 1 a 10.  
- Use um loop while para calcular a soma dos números de 1 a 5.  

*/

const num = 0;

function checkNumber(num)
{
    if (num > 0)
    {
        console.log(`The number ${num} is positive.`);
    }

    else if (num < 0)
    {
        console.log(`The number ${num} is negative. `);
    }

    else if (num == 0)
    {
        console.log(`The number ${num} is equal zero. `);
    }

    return;
}

checkNumber(num);



function printNumber()
{
    for(let i = 1; i <=10 ; i++)
    {
        console.log(`The print of number 1 to 10: ${i}`);
    }
}

printNumber();


// - Use um loop while para calcular a soma dos números de 1 a 5.  
function sumNumbers()
{
    let sum = 0; // variável para armazenar a soma
    let i = 1; // variável de controle para o loop

    while (i <=5)
    {
        sum += i 
        i++;
    }
    console.log(`The sum of numbers from 1 to 5 is: ${sum}`);
}

sumNumbers();

/* 
Crie um sistema de menu usando switch-case:  
- Se o usuário digitar "A", exiba "Opção A selecionada".  
- Se digitar "B", exiba "Opção B selecionada".  
- Para outras entradas, exiba "Opção inválida".  
- Use um loop do-while para repetir o menu até o usuário digitar "S" (saída).  
*/

function menu()
{
    let option = "e";
    switch (option.toUpperCase())
    {
        case "A":
            console.log("Option A selected");
            break;
        
        case "B": 
           console.log("Option B selected");
           break;
           
        case "E":
            console.log("Exiting the menu...");
            break;

        default:
            console.log("Invalid option");
            break;
        
    }
   while (option != "E") 
   {
        menu();
        break;
   }
    
}

menu();