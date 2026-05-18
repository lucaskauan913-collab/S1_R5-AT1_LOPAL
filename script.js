
let soma = 0;

for (let i = 1; i <= 10; i = i + 1) {
   let somaAnterior = soma
    soma = soma + i;
    alert(somaAnterior + "+" + i + " = " + soma);
}



