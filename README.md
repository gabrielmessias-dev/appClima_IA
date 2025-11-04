# ☀️ São Pedro Vibes (App de Clima)

Um aplicativo web moderno, robusto e responsivo para consultar o clima atual e a previsão para os próximos 7 dias em qualquer cidade do mundo.

O projeto utiliza a **API gratuita do Open-Meteo** e foi desenvolvido com **JavaScript puro (ES Modules)**, focado em **boas práticas de separação de responsabilidades**, **performance com cache inteligente** e uma **interface de utilizador dinâmica**.

![Preview do São Pedro Vibes](https://i.imgur.com/FBvaDem.png)  

![Preview do São Pedro Vibes](https://i.imgur.com/6OOWIg9.png) 

---

## 🚀 Tecnologias Utilizadas

- **HTML5** → Estrutura semântica da página, otimizada para o card principal.  
- **CSS3** → Estilização moderna (efeito *Glassmorphism*), layout com Flexbox e fundos dinâmicos.  
- **JavaScript (ES Modules)** → Lógica principal da aplicação, manipulação do DOM e gestão de estado.  
- **APIs (Open-Meteo)**:  
  - *Geocoding API*: Sugestões e conversão de nomes de cidades em coordenadas.  
  - *Forecast API*: Dados de clima atual e previsão de 7 dias.  
- **Node.js + Jest** → Suíte de testes automatizados para a lógica de negócios.

---

## ✨ Funcionalidades

### ✅ Interface Dinâmica e Moderna
- Fundo muda automaticamente conforme o clima (Sol, Chuva, Neve, Nublado, Noite).  
- Ícones de emoji (☀️, 🌧️, ❄️, 🌙) refletem o clima atual.  
- Layout em “card” com efeito de vidro fosco (*Glassmorphism*).

### ✅ Busca Inteligente com Sugestões (Autocomplete)
- Sugestões aparecem conforme o usuário digita (após 3 caracteres).  
- Uso de *debounce* para otimizar chamadas à API.

### ✅ Dados Detalhados e Previsão de 7 Dias
- Exibe Temperatura, Condição, Umidade e Vento atuais.  
- Mostra previsão semanal com temperaturas mínimas e máximas.

### ✅ Cache Inteligente e Modo Offline
- Dados armazenados no `localStorage` por 15 minutos.  
- Cache usado para reduzir chamadas de API.  
- Funciona mesmo offline, exibindo os últimos dados.

### ✅ Feedback Claro ao Usuário
- Mensagens visuais para “carregando...”, “erro” e “offline”.

### ✅ Tratamento de Erros Robusto
- Suporte a entradas inválidas e falhas de rede.

---

## 📁 Estrutura do Projeto

Segue o princípio de **Separation of Concerns (SoC)** para facilitar manutenção e testes.

```
📦 raiz do projeto
 ┣ 📂 assets
 ┃ ┣ 📂 css
 ┃ ┃ ┗ 📄 style.css ← “Arquiteto”: aparência do restaurante
 ┃ ┗ 📂 js
 ┃ ┃ ┣ 📄 clima.js ← “Cozinheiro”: busca APIs, cache e traduz dados
 ┃ ┃ ┗ 📄 main.js ← “Garçom”: conecta o HTML, escuta eventos e atualiza tela
 ┣ 📂 tests
 ┃ ┗ 📄 clima.test.js ← “Inspetor de Qualidade”: garante a lógica correta
 ┗ 📄 index.html ← “Planta Baixa” do restaurante
```

---

## 🧪 Testes Automatizados

### 🔹 Testes de Unidade
- `traduzirCodigoClima`: traduz corretamente códigos WMO, incluindo desconhecidos.

### 🔹 Testes de Integração
- `obterClima`: valida fluxos de sucesso e falha com *fetch mockado*.

### 🧱 Cenários de Erro Testados
- ✅ Cidade válida → fluxo normal.  
- ❌ Cidade inexistente → retorna erro.  
- ⚠️ Falha de rede → mensagens claras ao usuário.

---

## 🛠️ Como Executar o Projeto

### 1️⃣ Rodando o Aplicativo (no Navegador)

```bash
git clone https://github.com/gabrielmessias-dev/appClima_IA.git
```
Abra o arquivo `index.html` no navegador.

💡 **Dica:** Use a extensão **Live Server** no VS Code para evitar erros de CORS/MIME Type ao usar ES Modules.

### 2️⃣ Rodando os Testes

```bash
npm install
npm test
```

Saída esperada:
```
PASS  tests/clima.test.js
Testes de Unidade: traduzirCodigoClima
  √ deve traduzir o código 0 para "Céu limpo"
  √ deve traduzir o código 61 para "Chuva leve"
  √ deve traduzir código 999 para "Condição desconhecida"
Testes de Integração: obterClima
  √ deve retornar dados de clima válidos
  √ deve retornar erro se cidade não for encontrada
  √ deve lidar com falha na API
```

---

## 📚 Conceitos Aplicados

- **Separação de Responsabilidades (SoC)**  
- **ES Modules (`import`/`export`)**  
- **Promises e `async/await`**  
- **Manipulação do DOM Dinâmica**  
- **Cache com `localStorage`**  
- **Debounce para Autocomplete**  
- **Testes Unitários e de Integração (Jest)**  
- **Mock de APIs**  
- **Design Responsivo com Flexbox**

---

## 🧑‍💻 Autor

**Gabriel Messias**  
Desenvolvedor JavaScript Full Stack  

Feito com ☕, paciência e paixão por código.
