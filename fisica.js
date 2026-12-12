// Troca qual seção aparece na tela
function mostrar(idSecao) {
  const secoes = document.querySelectorAll(".secao");
  secoes.forEach((secao) => {
    secao.classList.remove("ativa");
  });

  document.getElementById(idSecao).classList.add("ativa");
}

// Cria o gráfico na aba Gráficos
const ctx = document.getElementById("meuGrafico");

new Chart(ctx, {
  type: "line",
  data: {
    labels: ["0", "0,02", "0,04", "0,06"], // Deformação Δx
    datasets: [{
      label: "Força (N)",
      data: [0, 0.5, 1.0, 1.5], // Valores da força
      borderColor: "#5c2d7e",
      backgroundColor: "rgba(201, 166, 232, 0.55)",
      pointBackgroundColor: "#290d3b",
      pointBorderColor: "#fbf7fe",
      pointRadius: 5,
      fill: true,
      tension: 0.15
    }]
  }
});
function mostrarGrafico(idGrafico, botaoClicado) {
  const conteudos = document.querySelectorAll('.conteudo-grafico');
  conteudos.forEach((item) => item.classList.remove('ativa'));

  const botoes = document.querySelectorAll('.sub-aba');
  botoes.forEach((btn) => btn.classList.remove('ativa'));

  const alvo = document.getElementById(idGrafico);
  if (alvo) {
    alvo.classList.add('ativa');
  }
  if (botaoClicado) {
    botaoClicado.classList.add('ativa');
  }
}