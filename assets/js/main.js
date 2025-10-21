// Importa a função de lógica principal
// O caminho './clima.js' funciona pois ambos estão na pasta 'assets/js/'
import { obterClima } from "./clima.js";

const formClima = document.getElementById("clima-form");
const inputCidade = document.getElementById("cidade-input");
const divResultado = document.getElementById("resultado-clima");

formClima.addEventListener("submit", async (evento) => {
  evento.preventDefault();

  const cidade = inputCidade.value;
  if (!cidade) {
    divResultado.innerHTML = `<p class="error">Por favor, digite o nome de uma cidade.</p>`;
    return;
  }

  divResultado.innerHTML = `<p class="loading">Buscando clima para ${cidade}...</p>`;

  // Chama a função importada do 'clima.js'
  const dadosDoClima = await obterClima(cidade);

  if (dadosDoClima.error) {
    divResultado.innerHTML = `<p class="error">Erro: ${dadosDoClima.error}</p>`;
  } else {
    divResultado.innerHTML = `
      <h2>${dadosDoClima.nome}</h2>
      <p><strong>Temperatura:</strong> ${dadosDoClima.temperatura}°C</p>
      <p><strong>Condição:</strong> ${dadosDoClima.descricao}</p>
    `;
  }
});
