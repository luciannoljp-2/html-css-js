/*Elaborar um programa para uma revenda de veículos. O programa deve ler o modelo e preço do veículo. Apresentar como resposta o valor de entrada para comprar o carro (50%) e o valor a pagar mensalmente (até 12 meses) para concluir o pagamento do veículo*/
function Promocao() {
  var inVeiculo = document.getElementById("inVeiculo");
  var inPreco = document.getElementById("inPreco");
  var outVeiculo = document.getElementById("outVeiculo");
  var outEntrada = document.getElementById("outEntrada");
  var outParcela = document.getElementById("outParcela");

  //Pegar os valores de entrada


  //calculos do valor de entrada e parcela
  var entrada = preco * 0.5;
  var parcela = entrada / 12;

  outVeiculo.textContent = "Promoção = " + veiculo;
  outEntrada.textContent = "Valor de Entrada = " + entrada.toFixed(2) + " kz";
  outParcela.textContent = "Parcela à pagar em 12 meses = " + parcela.toFixed(2) + " kz";

}
//Referênciar o botão e adicionar o evento clique para chamar a função Promocao()
 