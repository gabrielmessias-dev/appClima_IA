// --- Início da Lógica de Cache ---

const TEMPO_EXPIRACAO_CACHE_MINUTOS = 15;

function salvarNoCache(chave, dados) {
  const agora = new Date().getTime();
  const item = { dados: dados, timestamp: agora };
  try {
    localStorage.setItem(chave, JSON.stringify(item));
  } catch (e) {
    console.error("Erro ao salvar no cache:", e);
  }
}

function obterDoCache(chave) {
  try {
    const itemString = localStorage.getItem(chave);
    if (!itemString) return null;
    const item = JSON.parse(itemString);
    const agora = new Date().getTime();
    const expiracaoMs = TEMPO_EXPIRACAO_CACHE_MINUTOS * 60 * 1000;
    if (agora - item.timestamp > expiracaoMs) {
      console.log(`Cache expirado para: ${chave}`);
      localStorage.removeItem(chave);
      return null;
    }
    console.log(`Cache encontrado e válido para: ${chave}`);
    return item.dados;
  } catch (e) {
    console.error("Erro ao ler o cache:", e);
    return null;
  }
}

function obterCacheOffline(chave) {
  try {
    const itemString = localStorage.getItem(chave);
    if (!itemString) return null;
    const item = JSON.parse(itemString);
    return item.dados;
  } catch (e) {
    return null;
  }
}

// --- Fim da Lógica de Cache ---

export function traduzirCodigoClima(code) {
  switch (code) {
    case 0:
      return "Céu limpo";
    case 1:
      return "Quase limpo";
    case 2:
      return "Parcialmente nublado";
    case 3:
      return "Nublado";
    case 45:
      return "Nevoeiro";
    case 48:
      return "Nevoeiro com geada";
    case 51:
      return "Garoa leve";
    case 53:
      return "Garoa moderada";
    case 55:
      return "Garoa intensa";
    case 61:
      return "Chuva leve";
    case 63:
      return "Chuva moderada";
    case 65:
      return "Chuva intensa";
    case 80:
      return "Pancadas de chuva leves";
    case 81:
      return "Pancadas de chuva moderadas";
    case 82:
      return "Pancadas de chuva violentas";
    case 95:
      return "Trovoada";
    default:
      return "Condição desconhecida";
  }
}

export function obterImagemDeFundo(weathercode, is_day) {
  let imagemUrl;

  if (is_day === 0) {
    imagemUrl =
      "https://images.unsplash.com/photo-1472551469335-b21901b0f56f?q=80&w=2070&auto=format&fit=crop"; // Noite
  } else if (weathercode >= 95) {
    imagemUrl =
      "https://images.unsplash.com/photo-1559008298-537430933866?q=80&w=1974&auto=format&fit=crop"; // Trovoada
  } else if (weathercode >= 71 && weathercode <= 86) {
    imagemUrl =
      "https://images.unsplash.com/photo-1517299321609-52687d1bc55a?q=80&w=2070&auto=format&fit=crop"; // Neve
  } else if (
    (weathercode >= 51 && weathercode <= 67) ||
    (weathercode >= 80 && weathercode <= 82)
  ) {
    imagemUrl =
      "https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?q=80&w=1974&auto=format&fit=crop"; // Chuva
  } else if (weathercode >= 2 && weathercode <= 48) {
    imagemUrl =
      "https://images.unsplash.com/photo-1501630834273-4b5604d2ee31?q=80&w=2070&auto=format&fit=crop"; // Nublado/Névoa
  } else {
    // --- NOVA URL PARA SOL/CÉU LIMPO ---
    imagemUrl =
      "https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?q=80&w=2070&auto=format&fit=crop"; // Sol (Nova imagem de praia/costa)
  }

  return { imagemUrl };
}

export function obterIconeClima(weathercode, is_day) {
  if (weathercode >= 71 && weathercode <= 86) return "❄️";
  if (weathercode >= 95) return "⛈️";
  if (
    (weathercode >= 51 && weathercode <= 67) ||
    (weathercode >= 80 && weathercode <= 82)
  )
    return "🌧️";
  if (weathercode >= 45 && weathercode <= 48) return "🌫️";
  if (weathercode >= 2 && weathercode <= 3) return "☁️";
  if (weathercode === 0 || weathercode === 1) {
    return is_day ? "☀️" : "🌙";
  }
  return is_day ? "☀️" : "🌙"; // Padrão
}

export async function obterClima(nomeCidade) {
  const chaveCache = `clima_${nomeCidade.toLowerCase().trim()}`;
  const dadosEmCacheValido = obterDoCache(chaveCache);
  if (dadosEmCacheValido) {
    dadosEmCacheValido.origem = "cache-valido";
    return dadosEmCacheValido;
  }

  console.log("Cache inválido ou expirado, buscando na API...");
  try {
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
      nomeCidade
    )}&count=1&language=pt&format=json`;
    const geoResponse = await fetch(geoUrl);
    if (!geoResponse.ok)
      throw new Error(`Geocodificação: ${geoResponse.statusText}`);
    const geoData = await geoResponse.json();
    if (!geoData.results || geoData.results.length === 0) {
      throw new Error(`Cidade não encontrada: ${nomeCidade}`);
    }
    const { latitude, longitude, name: nomeEncontrado } = geoData.results[0];

    const params = {
      latitude: latitude,
      longitude: longitude,
      current:
        "temperature_2m,is_day,weathercode,windspeed_10m,winddirection_10m,relativehumidity_2m",
      hourly:
        "temperature_2m,weathercode,windspeed_10m,winddirection_10m,is_day",
      daily: "temperature_2m_max,temperature_2m_min,weathercode",
      timezone: "auto",
      forecast_days: 7,
    };
    const weatherUrl = `https://api.open-meteo.com/v1/forecast?${new URLSearchParams(
      params
    )}`;
    const weatherResponse = await fetch(weatherUrl);
    if (!weatherResponse.ok)
      throw new Error(`API de Clima: ${weatherResponse.statusText}`);
    const weatherData = await weatherResponse.json();

    const climaAtual = weatherData.current;
    const descricaoDoClima = traduzirCodigoClima(climaAtual.weathercode);

    const dadosParaRetorno = {
      nome: nomeEncontrado,
      temperatura: climaAtual.temperature_2m,
      descricao: descricaoDoClima,
      umidade: climaAtual.relativehumidity_2m,
      ventoVelocidade: climaAtual.windspeed_10m,
      ventoDirecao: climaAtual.winddirection_10m,
      is_day: climaAtual.is_day,
      dadosCompletos: weatherData,
      origem: "api",
    };

    salvarNoCache(chaveCache, dadosParaRetorno);
    return dadosParaRetorno;
  } catch (error) {
    console.error(`Falha ao obter clima da API: ${error.message}`);
    const dadosOffline = obterCacheOffline(chaveCache);
    if (dadosOffline) {
      console.warn("Falha de rede. Servindo dados do cache (expirados).");
      dadosOffline.origem = "cache-offline";
      return dadosOffline;
    }
    return {
      error: "Falha ao buscar dados. Verifique sua conexão com a internet.",
    };
  }
}

export async function buscarSugestoesCidades(termoBusca) {
  const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
    termoBusca
  )}&count=5&language=pt&format=json`;
  try {
    const geoResponse = await fetch(geoUrl);
    if (!geoResponse.ok) throw new Error("API de Geocodificação falhou");
    const geoData = await geoResponse.json();
    return geoData.results || [];
  } catch (error) {
    console.error("Erro ao buscar sugestões:", error.message);
    return [];
  }
}
