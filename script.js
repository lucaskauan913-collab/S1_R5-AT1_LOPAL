let num = 1
quantidadeN = 0
soma = 0

while (num != 0) {
    num = Number(prompt("digite um numero [0 para]"));
    soma = soma + num;
    quantidadeN++;

}
let media = soma / (quantidadeN -1);
alert(
    "quantidade:" + (quantidadeN -1) + "\n" + "soma: " + soma + "\n" + "Média: " + media
);