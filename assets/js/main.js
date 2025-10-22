// Importa TODAS as funções necessárias do clima.js
import {
  buscarSugestoesCidades,
  obterClima,
  obterIconeClima,
  obterImagemDeFundo,
  traduzirCodigoClima,
} from "./clima.js";

// --- Referências aos elementos do DOM ---
const formClima = document.getElementById("clima-form");
const inputCidade = document.getElementById("cidade-input");
const divResultado = document.getElementById("resultado-clima");
const appTitle = document.getElementById("app-title");
const sugestoesContainer = document.getElementById("sugestoes-cidades");

// Muda o título do App
appTitle.textContent = "São Pedro Vibes";

// --- Lógica de Submissão Principal (Formulário) ---

formClima.addEventListener("submit", async (evento) => {
  evento.preventDefault();
  limparSugestoes();

  const cidade = inputCidade.value;
  if (!cidade) {
    divResultado.innerHTML = `<p class="error">Por favor, digite o nome de uma cidade.</p>`;
    return;
  }

  divResultado.innerHTML = `<p class="loading">Buscando clima...</p>`;
  const dadosDoClima = await obterClima(cidade);

  if (dadosDoClima.error) {
    divResultado.innerHTML = `<p class="error">Erro: ${dadosDoClima.error}</p>`;
    // Não mexemos no background em caso de erro, CSS padrão assume
  } else {
    // Aplica o fundo dinâmico
    const weathercodeAtual = dadosDoClima.dadosCompletos.current.weathercode;
    const isDayAtual = dadosDoClima.is_day;
    console.log(
      `Buscando imagem para: weathercode=${weathercodeAtual}, is_day=${isDayAtual}`
    );
    const { imagemUrl } = obterImagemDeFundo(weathercodeAtual, isDayAtual);
    console.log(`URL da imagem obtida: ${imagemUrl}`);
    if (!imagemUrl) {
      console.error("ERRO: URL da imagem de fundo está vazia ou indefinida!");
    } else {
      document.body.style.backgroundImage = `url('${imagemUrl}')`;
      console.log("Background image aplicado.");
      console.log("Estilo aplicado:", document.body.style.backgroundImage);
    }

    // Obtém o ícone correto
    const iconeClima = obterIconeClima(weathercodeAtual, isDayAtual);

    let htmlResultado = "";

    // Adiciona aviso offline
    if (dadosDoClima.origem === "cache-offline") {
      htmlResultado += `<p class="aviso-offline">⚠️ Está offline. A mostrar últimos dados guardados.</p>`;
    }

    // Renderiza Clima Atual
    htmlResultado += `
      <h2>${dadosDoClima.nome} ${iconeClima}</h2>
      <div class="clima-atual-detalhes">
        <p><strong>Temperatura:</strong> ${dadosDoClima.temperatura}°C</p>
        <p><strong>Condição:</strong> ${dadosDoClima.descricao}</p>
        <p><strong>Umidade:</strong> ${dadosDoClima.umidade}%</p>
        <p><strong>Vento:</strong> ${dadosDoClima.ventoVelocidade} km/h</p>
      </div>
    `;

    // Renderiza Previsão Semanal
    htmlResultado += `<h3>Previsão para 7 dias</h3>`;
    htmlResultado += `<ul class="previsao-semanal">`;
    const previsaoDiaria = dadosDoClima.dadosCompletos.daily;

    // --- INÍCIO DA ATUALIZAÇÃO DO LOOP DA PREVISÃO ---
    for (let i = 0; i < previsaoDiaria.time.length; i++) {
      const diaFormatado = new Date(
        previsaoDiaria.time[i] + "T00:00:00"
      ).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" });

      const maxTemp = previsaoDiaria.temperature_2m_max[i];
      const minTemp = previsaoDiaria.temperature_2m_min[i];
      const codigoClima = previsaoDiaria.weathercode[i];
      const descricaoClimaSemana = traduzirCodigoClima(codigoClima);
      // Obtém o ícone para o dia da previsão (usando is_day = 1, pois é previsão diurna)
      const iconeDiaSemana = obterIconeClima(codigoClima, 1);

      // Nova estrutura do LI com classes para estilização
      htmlResultado += `
        <li class="previsao-item">
          <div class="previsao-info">
            <span class="previsao-data">${diaFormatado}</span>
            <span class="previsao-descricao">${iconeDiaSemana} ${descricaoClimaSemana}</span>
          </div>
          <div class="previsao-temps">
            <span class="temp temp-max">⬆️ ${maxTemp}°C</span>
            <span class="temp temp-min">⬇️ ${minTemp}°C</span>
          </div>
        </li>
      `;
    }
    // --- FIM DA ATUALIZAÇÃO DO LOOP DA PREVISÃO ---

    htmlResultado += `</ul>`;
    divResultado.innerHTML = htmlResultado;
  }
});

// --- LÓGICA DE SUGESTÕES (AUTOCOMPLETE) ---

function debounce(func, delay = 300) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      func.apply(this, args);
    }, delay);
  };
}

function limparSugestoes() {
  sugestoesContainer.innerHTML = "";
  sugestoesContainer.style.display = "none";
}

async function handleInputCidades(termoBusca) {
  if (termoBusca.length < 3) {
    limparSugestoes();
    return;
  }
  const sugestoes = await buscarSugestoesCidades(termoBusca);
  if (sugestoes.length === 0) {
    limparSugestoes();
    return;
  }
  sugestoesContainer.innerHTML = "";
  sugestoes.forEach((cidade) => {
    const item = document.createElement("div");
    item.classList.add("sugestao-item");
    let nomeExibido = cidade.name;
    if (cidade.admin1) nomeExibido += `, ${cidade.admin1}`;
    if (cidade.country) nomeExibido += `, ${cidade.country}`;
    item.textContent = nomeExibido;
    item.dataset.nomeCidade = cidade.name;
    item.addEventListener("click", () => handleCliqueSugestao(cidade.name));
    sugestoesContainer.appendChild(item);
  });
  sugestoesContainer.style.display = "block";
}

function handleCliqueSugestao(nomeCidade) {
  inputCidade.value = nomeCidade;
  limparSugestoes();
  formClima.requestSubmit();
}

// --- Event Listeners para Sugestões ---
inputCidade.addEventListener(
  "input",
  debounce((e) => {
    handleInputCidades(e.target.value);
  })
);
document.addEventListener("click", (e) => {
  if (
    !inputCidade.contains(e.target) &&
    !sugestoesContainer.contains(e.target)
  ) {
    limparSugestoes();
  }
});
