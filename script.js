let opcao = 0
while (opcao != 3) {

    opcao = Number(prompt("digite uma opção:" + "\n" + "1-inserir produto " + "\n" + " 2-listar produtos " + "\n" + "3 - sair" + "\n"
    ));
    if (opcao == 1) {

        alert("vc digitou inserir produto")

    } else if (opcao == 2){

        alert("listando produtos ...")

} else if (opcao == 3) {

    alert("encerrando")
}else {
    alert("opção inválida")

}
}
//o uso do while é para o código é para repetir a pergunta e o código apenas acabar quando o usuário digitar 3
//o else if é para falar se digitar 1 faça isso se não ai ele ja fala o proximo se
// o else if da para ser substituido com swuit-case