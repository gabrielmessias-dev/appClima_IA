# ☀️ App de Previsão do Tempo (Open-Meteo)

Um aplicativo web simples, mas robusto, para consultar o clima atual de qualquer cidade.  
O projeto utiliza a **API gratuita do Open-Meteo** e foi desenvolvido com **JavaScript puro (ES Modules)**,  
focado em **boas práticas de separação de responsabilidades** e **testes automatizados com Jest**.

---

## 🚀 Tecnologias Utilizadas

- **HTML5** → Estrutura semântica da página.  
- **CSS3** → Estilização (arquivo: `assets/css/style.css`).  
- **JavaScript (ES Modules)** → Lógica principal da aplicação, com `import`/`export`.  
- **APIs (Open-Meteo)**:
  - *Geocoding API*: converte nomes de cidades em coordenadas (latitude/longitude).  
  - *Forecast API*: obtém os dados do clima a partir das coordenadas.  
- **Node.js + Jest** → Suíte de testes automatizados.

---

## ✨ Funcionalidades

✅ **Busca Dinâmica:** digite o nome de qualquer cidade e veja o clima atual.  
✅ **Tradução de Clima:** converte códigos WMO (ex: `3`) em descrições amigáveis (ex: “Nublado”).  
✅ **Feedback ao Usuário:** mensagens de “carregando…” e erros tratadas com clareza.  
✅ **Tratamento de Erros:** suporte a entradas inválidas e falhas de rede.

---

## 📁 Estrutura do Projeto

O projeto segue o princípio de **Separation of Concerns**, o que facilita a manutenção, testes e escalabilidade.  
Usamos uma analogia divertida de um restaurante 🍽️:

📦 raiz do projeto
┣ 📂 assets
┃ ┣ 📂 css
┃ ┃ ┗ 📄 style.css
┃ ┗ 📂 js
┃ ┣ 📄 clima.js ← O “Cozinheiro”: lógica pura (fetch, tradução, tratamento de dados)
┃ ┗ 📄 main.js ← O “Garçom”: conecta o HTML à lógica, escuta eventos e atualiza a tela
┣ 📂 tests
┃ ┗ 📄 clima.test.js ← O “Inspetor de Qualidade”: garante que o cozinheiro trabalha direito 😄
┗ 📄 index.html

---

## 🧪 Testes Automatizados

Uma parte essencial deste projeto foi **garantir a corretude da lógica de negócios** usando o **Jest**.

**O que é testado?**

### 🔹 Testes de Unidade
- Função `traduzirCodigoClima`:  
  Garante que códigos WMO sejam traduzidos corretamente, inclusive casos desconhecidos.

### 🔹 Testes de Integração
- Função `obterClima`:  
  Valida os fluxos principais de sucesso e falha.  
  O `fetch` foi **mockado** para simular respostas das APIs sem depender da internet.

### 🧱 Cenários de Erro Testados
- ✅ Cidade válida → fluxo “feliz”.  
- ❌ Cidade inexistente → API de geocodificação retorna vazio.  
- ⚠️ Falha de rede nas APIs → erros tratados com mensagens claras ao usuário.

---

## 🛠️ Como Executar o Projeto

Você precisará do **Node.js** instalado para rodar os testes.

### 1️⃣ Rodando o Aplicativo (no Navegador)

Clone o repositório e acesse a pasta:

```
git clone https://github.com/gabrielmessias-dev/appClima_IA.git
```
Abra o arquivo index.html no seu navegador.

💡 Dica: Use a extensão Live Server no VS Code.
Como o projeto usa ES Modules, abrir o arquivo direto (file:///...) pode gerar erros de CORS/MIME type.
O Live Server resolve isso automaticamente.

2️⃣ Rodando os Testes (no Terminal)
Abra um terminal na raiz do projeto e instale as dependências:

```
npm install
```
Execute a suíte de testes:

```
npm test
```

Você deverá ver uma saída semelhante a esta:

```
PASS  tests/clima.test.js
  Testes de Unidade: traduzirCodigoClima
    √ deve traduzir o código 0 para "Céu limpo"
    √ deve traduzir o código 61 para "Chuva leve"
    √ deve traduzir um código desconhecido 999 para "Condição desconhecida"
  Testes de Integração: obterClima
    √ deve retornar os dados do clima para uma cidade válida
    √ deve retornar um erro se a cidade não for encontrada
    √ deve retornar um erro se a API de Geocodificação falhar
    √ deve retornar um erro se a API de Clima falhar

Test Suites: 1 passed, 1 total
Tests:       7 passed, 7 total
```

📚 Conceitos Aplicados
Separação de responsabilidades (SoC)

Boas práticas de modularização

Mock de APIs em testes

Promises e async/await

Manipulação dinâmica do DOM

Feedback visual para o usuário

🧑‍💻 Autor
Gabriel Messias
Desenvolvedor Javascript FullStack

Feito com ☕, paciência e paixão por código.
