# Porsche Sales Intelligence — Executive Dashboard

Para visualizar clique aqui: https://jfsantana01.github.io/dashboard-porche/

Projeto do curso **AI Reports com Excel**, de **Felipe Aguiar**.

Dashboard executivo de vendas de veículos Porsche, construído em HTML/CSS/JS puro a partir dos dados de `base.csv`, com identidade visual inspirada na marca (fundo escuro, vermelho Porsche como destaque, tipografia moderna, glassmorphism moderado).

## Como executar

Não precisa de servidor nem instalação. Basta abrir o `index.html` diretamente no navegador (duplo clique).

Os dados de `base.csv` são embutidos como texto em `script.js` (`CSV_TEXT`) e parseados em tempo de execução — isso evita o bloqueio de CORS que os navegadores aplicam a `fetch()` de arquivos locais quando a página é aberta via `file://`, e também funciona sem alterações se o projeto for publicado como página estática (ex.: GitHub Pages).

Os gráficos usam [Chart.js](https://www.chartjs.org/) via CDN (`cdnjs.cloudflare.com`), então é necessário estar conectado à internet para que os gráficos de Evolução de Vendas e Vendas por Região sejam renderizados. Sem internet, o restante do dashboard (KPIs, rankings, insights, tabela) continua funcionando normalmente.

## Estrutura de arquivos

```
index.html   → estrutura e seções do dashboard
style.css    → identidade visual (tema escuro/Porsche, layout, responsividade)
script.js    → dados (CSV embutido), filtros, agregações e renderização
base.csv     → fonte de dados original (100 registros de vendas)
```

## Fonte de dados

`base.csv` contém 100 registros de vendas com as colunas: `id`, `date`, `customer`, `model`, `year`, `price`, `mileage`, `payment`, `city`, `state`, `salesperson`, `status`.

Os dados são do mercado americano (cidades e estados dos EUA, valores em USD), com a interface do dashboard em português. A partir do `state`, os registros são agrupados em regiões nos moldes das regiões censitárias dos EUA (Nordeste, Meio-Oeste, Sul, Oeste) — não há um mapa do Brasil, já que a base não é de vendas brasileiras.

Algumas datas vêm como `INVALID` na base; esses registros são tratados à parte (não entram nos cálculos de evolução temporal, mas continuam contando nos demais indicadores).

## Funcionalidades implementadas

- **Header executivo**: título, subtítulo, período selecionado, indicador de base carregada e botão "Limpar filtros".
- **KPIs**: faturamento total (com gauge de crescimento), veículos vendidos, ticket médio, melhor região e melhor vendedor — cada um comparado com o período anterior quando há base de comparação.
- **Filtros dinâmicos e combináveis**: Ano, Região, Estado, Modelo, Vendedor, Faixa de Preço, Status de Entrega e Pagamento, com contagem por opção, busca interna nos filtros com muitas opções e contador de filtros ativos.
- **Evolução das vendas**: gráfico de linha com alternância entre Faturamento, Veículos e Ticket Médio.
- **Vendas por região**: gráfico de barras + ranking com faturamento, participação e ticket médio.
- **Vendas por modelo**: Top 5 modelos por volume, com barras de participação.
- **Ranking de vendedores**: pódio com destaque visual para os 3 primeiros colocados, ordenável por faturamento, vendas ou ticket médio.
- **Executive Insights**: frases geradas dinamicamente a partir dos dados filtrados (região líder, modelo mais vendido, vendedor líder etc.), sem informação inventada.
- **Análise de oportunidades**: sinalização visual (atenção / risco / positivo) para status de pedidos com problema (ex.: cancelamentos).
- **Tabela detalhada**: busca, ordenação por coluna, paginação e formatação monetária/de data, respeitando os filtros globais.
- **Responsivo**, com layout otimizado para telas grandes (uso em apresentação/projetor).

## Adaptações em relação ao prompt original

O prompt do curso (reproduzido abaixo) pedia, entre outras coisas, mapa do Brasil e moeda local — como a base fornecida é do mercado americano, essas partes foram adaptadas para a realidade dos dados disponíveis (regiões dos EUA, valores em USD), seguindo a própria instrução do prompt de não inventar informações que não existam na base.

## Tecnologias

- HTML5 + CSS3 (sem framework)
- JavaScript vanilla (sem build step)
- [Chart.js 4.5](https://www.chartjs.org/) via CDN, para os gráficos de linha e barras

---

## Prompt

```
Crie um **dashboard executivo de vendas de veículos Porsche**, utilizando como fonte de dados exclusivamente o arquivo **`base.csv`**.

Antes de desenvolver o dashboard, **analise a estrutura do `base.csv`**, identificando automaticamente as colunas, tipos de dados, dimensões e métricas disponíveis. Não invente informações que não existam na base. Caso algum indicador solicitado não possa ser calculado com os dados disponíveis, adapte o dashboard ou simplesmente não o exiba.

O resultado deve ser um **dashboard HTML completo, moderno, interativo e visualmente sofisticado**, com aparência de um sistema desenvolvido para apresentação à **diretoria de uma empresa automotiva premium**.

### OBJETIVO

O dashboard deve permitir que a diretoria tenha uma visão rápida e estratégica do desempenho comercial, identificando:

* Quanto foi vendido;
* Quanto foi faturado;
* Quais modelos possuem maior desempenho;
* Quais regiões apresentam melhores resultados;
* Quais vendedores possuem melhor desempenho;
* Como as vendas evoluem ao longo do tempo;
* Onde existem oportunidades ou quedas de desempenho;
* Quais modelos, regiões ou vendedores merecem atenção.

### IDENTIDADE VISUAL

Utilize uma identidade visual inspirada na **Porsche**, mas sem transformar o dashboard em uma simples página institucional.

O design deve transmitir:

* Luxo;
* Performance;
* Tecnologia;
* Exclusividade;
* Precisão;
* Sofisticação.

Utilize preferencialmente:

* Fundo predominantemente escuro;
* Preto/grafite;
* Branco;
* Vermelho Porsche como cor de destaque;
* Tons metálicos/cinza para elementos secundários;
* Tipografia moderna e elegante;
* Cards sofisticados;
* Bordas discretas;
* Sombras suaves;
* Glassmorphism de forma moderada;
* Microanimações;
* Transições suaves.

Evite excesso de vermelho, excesso de efeitos ou aparência de site de concessionária.

O resultado deve parecer um **cockpit executivo de dados**, e não apenas um conjunto de gráficos.

### ESTRUTURA DO DASHBOARD

#### 1. HEADER

Criar um header premium contendo:

* Título: "Porsche Sales Intelligence"
* Subtítulo: "Executive Sales Dashboard"
* Período atualmente selecionado
* Indicador de atualização dos dados
* Botão para limpar filtros

Se houver um logo disponível localmente, utilize-o. Caso contrário, não invente uma imagem do logo.

---

#### 2. KPIs EXECUTIVOS

Criar cards de indicadores no topo.

Priorizar, conforme disponibilidade dos dados:

* Faturamento total;
* Veículos vendidos;
* Ticket médio;
* Crescimento percentual;
* Meta x realizado;
* Margem/lucro;
* Participação de mercado, caso exista;
* Melhor região;
* Melhor vendedor.

Cada KPI deve apresentar:

* Valor principal;
* Comparação com período anterior, quando possível;
* Percentual de crescimento/queda;
* Indicador visual positivo/negativo;
* Pequeno gráfico de tendência quando fizer sentido.

Os KPIs devem ser atualizados automaticamente conforme os filtros.

---

#### 3. FILTROS DINÂMICOS

Criar uma área de filtros elegante e compacta.

Os filtros devem ser gerados com base nas colunas existentes no `base.csv`.

Priorizar:

* Período;
* Ano;
* Mês;
* Região;
* Estado;
* Cidade;
* Modelo;
* Vendedor;
* Faixa de preço;
* Outros campos relevantes encontrados na base.

Os filtros devem funcionar de forma combinada.

Exemplo:

Selecionar "Sudeste" + "2026" + "911 Carrera"

deve atualizar **todos os KPIs, gráficos, rankings e tabelas**.

Adicionar:

* Botão "Limpar filtros";
* Contador de filtros ativos;
* Possibilidade de seleção múltipla;
* Busca dentro dos filtros quando houver muitos valores.

---

### 4. EVOLUÇÃO DAS VENDAS

Criar um gráfico de linha ou área mostrando a evolução das vendas ao longo do tempo.

Exibir:

* Quantidade de veículos;
* Faturamento;
* Comparação com período anterior, se os dados permitirem.

Permitir alternar entre:

* Vendas;
* Faturamento;
* Ticket médio.

Adicionar tooltips detalhados.

---

### 5. VENDAS POR REGIÃO

Criar uma visualização sofisticada das vendas por região.

Preferencialmente utilizar:

* Mapa do Brasil, caso seja possível com os dados disponíveis;
* Ou gráfico de barras horizontal premium.

Exibir:

* Quantidade vendida;
* Faturamento;
* Participação percentual;
* Ticket médio.

Ao passar o mouse sobre uma região, mostrar os principais indicadores.

Criar ranking:

1. Região
2. Vendas
3. Faturamento
4. Participação
5. Ticket médio

---

### 6. VENDAS POR MODELO

Criar uma análise dos modelos Porsche.

Exibir:

* Modelos mais vendidos;
* Faturamento por modelo;
* Participação nas vendas;
* Ticket médio;
* Evolução temporal.

Criar ranking dos modelos.

Sempre que possível, utilizar visualizações que permitam identificar rapidamente o **Top 5**.

Exemplo de modelos, somente se existirem na base:

* 911;
* Cayenne;
* Macan;
* Panamera;
* Taycan;
* 718.

Não inventar modelos que não estejam no CSV.

---

### 7. RANKING DE VENDEDORES

Criar um ranking comercial dos vendedores.

Exibir:

* Vendedor;
* Quantidade de veículos vendidos;
* Faturamento;
* Ticket médio;
* Participação;
* Evolução.

Destacar visualmente:

🥇 1º colocado
🥈 2º colocado
🥉 3º colocado

Permitir ordenar por:

* Vendas;
* Faturamento;
* Ticket médio.

---

### 8. ANÁLISE DE PERFORMANCE

Criar uma área para identificar automaticamente pontos relevantes dos dados.

Exemplos:

* Região com maior crescimento;
* Região com maior queda;
* Modelo mais vendido;
* Modelo com maior faturamento;
* Vendedor líder;
* Maior ticket médio;
* Período de maior venda;
* Período de menor venda.

Gerar uma seção chamada:

**"Executive Insights"**

Os insights devem ser calculados dinamicamente a partir dos dados filtrados.

Exemplo:

"Sudeste concentra 46,2% das vendas no período selecionado."

"Macan representa 31,8% dos veículos vendidos."

"João Silva lidera o ranking com R$ 2,4 milhões em vendas."

Não criar informações fictícias.

---

### 9. ANÁLISE DE OPORTUNIDADES

Caso os dados permitam, criar uma seção identificando:

* Regiões com baixo desempenho;
* Modelos com queda nas vendas;
* Vendedores abaixo da média;
* Períodos de baixa performance;
* Oportunidades de crescimento.

Usar indicadores visuais para diferenciar:

* Performance positiva;
* Atenção;
* Performance negativa.

---

### 10. TABELA DETALHADA

Adicionar uma tabela completa com os registros do `base.csv`.

Recursos:

* Pesquisa;
* Ordenação;
* Paginação;
* Filtros;
* Colunas configuráveis;
* Formatação monetária;
* Formatação de datas;
* Destaque visual de valores importantes.

A tabela deve respeitar os filtros globais.

---

### 11. EXPERIÊNCIA E INTERATIVIDADE

O dashboard deve ser totalmente interativo.

Todos os componentes devem responder aos filtros.

Adicionar:

* Hover nos gráficos;
* Tooltips;
* Animações suaves;
* Transições;
* Cards interativos;
* Drill-down quando fizer sentido;
* Ordenação de rankings;
* Pesquisa;
* Responsividade.

Evitar animações exageradas que prejudiquem a leitura.

---

### 12. TECNOLOGIA

Entregar uma aplicação que possa ser executada localmente.

Preferencialmente utilizar:

* HTML5;
* CSS3;
* JavaScript;
* Chart.js ou outra biblioteca adequada para gráficos;
* Bibliotecas externas via CDN somente quando necessário.

O dashboard deve carregar e processar o arquivo:

`base.csv`

Evite criar backend caso não seja necessário.

Caso o navegador não permita carregar o CSV diretamente por questões de segurança, criar uma solução simples para execução local ou explicar claramente como executar.

---

### 13. RESPONSIVIDADE

O dashboard deve funcionar em:

* Desktop;
* Notebook;
* Tablet.

Priorizar a experiência em **tela grande**, pois o dashboard será utilizado em apresentações para diretoria/projetor.

Em telas grandes, aproveitar bem o espaço horizontal.

---

### 14. APRESENTAÇÃO EXECUTIVA

A primeira tela deve permitir que um diretor compreenda o cenário comercial em aproximadamente **30 segundos**.

A hierarquia visual deve ser:

1. KPIs principais;
2. Evolução das vendas;
3. Regiões;
4. Modelos;
5. Vendedores;
6. Insights;
7. Detalhamento.

Não sobrecarregar a tela inicial.

---

### IMPORTANTE

Não crie apenas um dashboard com gráficos genéricos.

Pense como um **Product Designer + Data Analyst + Diretor Comercial de uma montadora premium**.

O resultado deve responder visualmente perguntas como:

* "Estamos vendendo mais ou menos?"
* "Onde estamos vendendo?"
* "O que estamos vendendo?"
* "Quem está vendendo?"
* "Quanto estamos faturando?"
* "Qual modelo está performando melhor?"
* "Qual região precisa de atenção?"
* "Quem são os melhores vendedores?"
* "Onde existe oportunidade?"

O dashboard deve ser **elegante, executivo, moderno, intuitivo e orientado à tomada de decisão**.

Utilize os dados reais do `base.csv` para definir os indicadores e visualizações.

Ao final, entregue:

1. `index.html`
2. `style.css`
3. `script.js`

Se possível, mantenha a aplicação organizada para que posteriormente seja fácil substituir o `base.csv` por uma API.
```
