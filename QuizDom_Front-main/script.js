const opcoes = document.querySelectorAll(".opcao");
const resultado = document.getElementById("resultado");

opcoes.forEach(function(opcao) {
  opcao.addEventListener("click", function() {
    opcoes.forEach(function(item) {
      item.classList.remove("certa");
      item.classList.remove("errada");
    });

    if (opcao.classList.contains("correta")) {
      opcao.classList.add("certa");
      resultado.textContent = "Acertou! A resposta correta é: Uma árvore de objetos do documento HTML.";
    } else {
      opcao.classList.add("errada");
      document.querySelector(".correta").classList.add("certa");
      resultado.textContent = "Errou! A resposta correta é: Uma árvore de objetos do documento HTML.";
    }
  });
});