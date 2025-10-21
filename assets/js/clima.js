/**
 * Traduz o código do clima (WMO) para uma descrição amigável em português.
 * @export
 */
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

/**
 * Busca o clima atual de uma cidade.
 * @export
 */
export async function obterClima(nomeCidade) {
  try {
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
      nomeCidade
    )}&count=1&language=pt&format=json`;
    const geoResponse = await fetch(geoUrl);
    if (!geoResponse.ok) {
      throw new Error(
        `Erro na API de Geocodificação: ${geoResponse.statusText}`
      );
    }

    const geoData = await geoResponse.json();
    if (!geoData.results || geoData.results.length === 0) {
      throw new Error(`Cidade não encontrada: ${nomeCidade}`);
    }

    const { latitude, longitude, name: nomeEncontrado } = geoData.results[0];

    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
    const weatherResponse = await fetch(weatherUrl);
    if (!weatherResponse.ok) {
      throw new Error(`Erro na API de Clima: ${weatherResponse.statusText}`);
    }

    const weatherData = await weatherResponse.json();
    const climaAtual = weatherData.current_weather;
    const descricaoDoClima = traduzirCodigoClima(climaAtual.weathercode);

    return {
      nome: nomeEncontrado,
      temperatura: climaAtual.temperature,
      descricao: descricaoDoClima,
    };
  } catch (error) {
    console.error(`Falha ao obter clima: ${error.message}`);
    return {
      error: error.message,
    };
  }
}
