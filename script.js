
let Num = Number(prompt("digite um número para saber a tabuada dele:"));
let tabuada = 0
resultado = " ";

if (isNaN (Number(Num))) {
    alert("você não digitou um numero mongol")
}else{
for (let i = 1; i <= 10; i++) {
    tabuada = Num * i

    resultado += Num + "x" + i + " = " + tabuada + "\n";
}
 alert(resultado);}