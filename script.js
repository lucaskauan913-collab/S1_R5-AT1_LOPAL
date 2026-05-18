let Resultado = " ";
let soma = 0;

for (let i = 1; i <= 10; i = i + 1) {
   let somaAnterior = soma
    soma = soma + i;
    Resultado += somaAnterior + "+" + i + " = " + soma + "\n";
}
alert(Resultado)


