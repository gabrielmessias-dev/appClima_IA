// ATUALIZADO: O caminho mudou.
// '../' significa "subir um nível" (sair de 'tests/')
// 'assets/js/clima.js' significa "descer para assets/js/clima.js"
import { jest } from "@jest/globals"; // <-- ESTA É A CORREÇÃO
import { obterClima, traduzirCodigoClima } from "../assets/js/clima.js";

// --- Testes de Unidade para traduzirCodigoClima ---
describe("Testes de Unidade: traduzirCodigoClima", () => {
  test('deve traduzir o código 0 para "Céu limpo"', () => {
    expect(traduzirCodigoClima(0)).toBe("Céu limpo");
  });

  test('deve traduzir o código 61 para "Chuva leve"', () => {
    expect(traduzirCodigoClima(61)).toBe("Chuva leve");
  });

  test('deve traduzir um código desconhecido 999 para "Condição desconhecida"', () => {
    expect(traduzirCodigoClima(999)).toBe("Condição desconhecida");
  });
});

// --- Testes de Integração para obterClima ---
describe("Testes de Integração: obterClima", () => {
  // Antes de cada teste, simulamos o 'fetch'
  beforeEach(() => {
    global.fetch = jest.fn();
    // Oculta logs de erro esperados durante os testes
    jest.spyOn(console, "error").mockImplementation(() => {});
  });

  // Limpa os mocks depois de cada teste
  afterEach(() => {
    console.error.mockRestore();
    jest.restoreAllMocks();
  });

  test("deve retornar os dados do clima para uma cidade válida", async () => {
    // 1ª chamada (Geocoding)
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        results: [{ name: "São Paulo", latitude: -23.55, longitude: -46.63 }],
      }),
    });
    // 2ª chamada (Weather)
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        current_weather: { temperature: 20.5, weathercode: 3 },
      }),
    });

    const clima = await obterClima("São Paulo");
    expect(clima.nome).toBe("São Paulo");
    expect(clima.temperatura).toBe(20.5);
    expect(clima.descricao).toBe("Nublado");
  });

  test("deve retornar um erro se a cidade não for encontrada", async () => {
    // 1ª chamada (Geocoding falha)
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ results: [] }),
    });

    const clima = await obterClima("Cidade Inexistente 123");
    expect(clima.error).toContain("Cidade não encontrada");
  });

  test("deve retornar um erro se a API de Geocodificação falhar", async () => {
    // 1ª chamada (Geocoding falha)
    global.fetch.mockResolvedValueOnce({
      ok: false,
      statusText: "Server Error",
    });

    const clima = await obterClima("Curitiba");
    expect(clima.error).toContain(
      "Erro na API de Geocodificação: Server Error"
    );
  });

  test("deve retornar um erro se a API de Clima falhar", async () => {
    // 1ª chamada (Geocoding OK)
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        results: [{ name: "Salvador", latitude: -12.97, longitude: -38.51 }],
      }),
    });
    // 2ª chamada (Weather falha)
    global.fetch.mockResolvedValueOnce({
      ok: false,
      statusText: "Weather API Down",
    });

    const clima = await obterClima("Salvador");
    expect(clima.error).toContain("Erro na API de Clima: Weather API Down");
  });
});
