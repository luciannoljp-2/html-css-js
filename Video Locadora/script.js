/*Criar um programa para uma vídeo locadora, que leia o titulo e a duração do filme em minutos. Exiba o titulo do filme e converta a duração para horas e minutos*/

function conversao() {
  //criar referencias dos elementos da página html
  var inFilme = document.getElementById("inFilme");
  var inMinutos = document.getElementById("inMinutos");
  var outFilme = document.getElementById("outFilme");
  var outHoras = document.getElementById("outHoras");

  //obter os conteúdos do campos de entrada inFilme e inMinutos
  var filme = inFilme.value;
  var duracao = Number(inMinutos.value);
  //calcular as horas 
  var horas = Math.floor(duracao / 60);
  //calculamos os minutos
  var minutos = duracao % 60;

  outFilme.textContent = "Titulo do Filme" + filme;
  outHoras.textContent = horas + " horas e " + minutos + " minutos";
}
//referenciar o btConverter
var btConverter = document.getElementById("btConverter")
//evento clique que chama a função converter()
btConverter.addEventListener("click", conversao);