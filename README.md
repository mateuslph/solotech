# 🌱 SoloTech

**Gestão agrícola, análises de solo e interpretação agronômica em um só lugar.**

O **SoloTech** é uma aplicação web para organizar culturas agrícolas, registrar resultados de análises de solo e apresentar recomendações de calagem e adubação. O projeto utiliza como referência o **Manual de Calagem e Adubação para os Estados do Rio Grande do Sul e de Santa Catarina (CQFS-RS/SC, 2016)**, com dados de fósforo e potássio pelo método **Mehlich-1**.

> 💡 **Novo por aqui?** Comece pela seção [Como funciona](#-como-funciona), conheça as [funcionalidades](#-funcionalidades) e depois siga o [guia de instalação](#-como-executar-localmente).

## 📌 Visão geral

| Área | O que você pode fazer |
| --- | --- |
| 🌾 Culturas | Cadastrar, pesquisar, editar, inativar e reativar culturas. |
| 🧪 Análises de solo | Registrar amostras, propriedades, talhões e resultados laboratoriais. |
| 📊 Interpretação | Consultar classificações de indicadores do solo e cálculos agronômicos. |
| 🧮 Fertilizantes | Visualizar a conversão das necessidades de nutrientes em produtos comerciais. |
| 🖨️ Relatórios | Abrir uma visualização preparada para impressão ou salvamento em PDF pelo navegador. |

## 🔎 Como funciona

O fluxo principal parte do cadastro de uma cultura e de uma análise de solo. Com os dados registrados, a API calcula os indicadores e disponibiliza a interpretação para a interface web.

---

## 🔄 Fluxo de Uso

O fluxo principal do sistema segue a sequência abaixo, do cadastro da cultura até a impressão do relatório agronômico:

## 🔎 Como funciona o SoloTech?

O SoloTech permite cadastrar culturas agrícolas, registrar análises de solo e gerar interpretações agronômicas.

### 🌱 Fluxo de funcionamento

```mermaid
flowchart TD
    A["1. Cadastrar cultura"]
    B["2. Registrar análise de solo"]
    C["3. Informar resultados do laboratório"]
    D["4. Solicitar interpretação"]
    E["5. Calcular calagem e NPK"]
    F["6. Converter nutrientes em fertilizantes"]
    G["7. Visualizar e imprimir relatório"]

    A --> B
    B --> C
    C --> D
    D --> E
    E --> F
    F --> G
```

### 💡 Exemplo de uso

Um usuário cadastra uma cultura agrícola, registra os resultados laboratoriais de um talhão e solicita a interpretação agronômica.

O sistema apresenta:

- 🧪 Classificação dos indicadores do solo.
- 🌱 Recomendação de calagem.
- 📊 Necessidades de N, P₂O₅ e K₂O.
- 📦 Quantidades de fertilizantes comerciais.
- 🖨️ Relatório preparado para impressão.

---

## 🧰 Tecnologias utilizadas

O SoloTech utiliza tecnologias modernas para oferecer uma aplicação organizada, escalável e de fácil manutenção.

| Camada | Tecnologias | Responsabilidade |
| :--- | :--- | :--- |
| 💻 **Front-end** | React, TypeScript, Vite, Tailwind CSS | Interface acessada pelo navegador. |
| 🔗 **Comunicação** | Axios | Comunicação com a API REST. |
| 🎨 **Interface** | Lucide React, Sonner | Ícones e notificações interativas. |
| ☕ **Back-end** | Java 25, Spring Boot | Regras de negócio e endpoints da API. |
| 🗄️ **Banco de dados** | PostgreSQL, Spring Data JPA | Armazenamento e gerenciamento dos dados. |
| ✅ **Validação** | Bean Validation | Validação dos dados recebidos. |
| 🔄 **Migrações** | Flyway | Versionamento da estrutura do banco. |
| 🐳 **Desenvolvimento** | Maven, Docker Compose | Compilação e infraestrutura local. |

---

### 🏗️ Arquitetura da aplicação

O SoloTech utiliza uma arquitetura dividida em três componentes principais:

1. **Front-end:** interface utilizada pelo usuário.
2. **Back-end:** processamento das requisições e regras de negócio.
3. **Banco de dados:** armazenamento das informações.

```mermaid
flowchart LR
    A["Usuario"]
    B["Frontend - React"]
    C["Backend - Spring Boot"]
    D["Banco de dados - PostgreSQL"]

    A --> B
    B -->|API REST| C
    C -->|JPA| D
    D -->|Dados| C
    C -->|Resposta| B
```

### 🔄 Como os componentes se comunicam?

1. 👤 O usuário acessa a interface React.
2. 💻 O front-end envia uma requisição HTTP.
3. ☕ O Spring Boot recebe e processa a solicitação.
4. 🗄️ O PostgreSQL armazena ou fornece os dados.
5. ✅ O back-end retorna a resposta ao front-end.
6. 📊 A interface apresenta as informações ao usuário.

> ℹ️ **Monorepo** significa que o código do front-end e do back-end fica no mesmo repositório, em pastas separadas.

## 📁 Estrutura do projeto

```text
solotech/
├── backend/                  # API REST e regras de negócio
│   ├── src/                  # Código-fonte Java e recursos
│   ├── pom.xml               # Configuração do Maven
│   └── docker-compose.yml    # Serviços locais, como PostgreSQL
├── frontend/                 # Aplicação web
│   ├── public/               # Arquivos públicos
│   ├── src/
│   │   ├── lib/
│   │   │   └── api.ts        # Configuração de comunicação com a API
│   │   ├── shared/           # Componentes e recursos compartilhados
│   │   └── features/
│   │       ├── cultures/     # Gestão de culturas
│   │       └── soil-analysis/ # Análises e interpretação do solo
│   ├── index.html
│   └── package.json
├── .gitignore
└── README.md
```

## ✨ Funcionalidades

### 1. 🌾 Gestão de culturas

**API:** ` /api/v1/culturas `

- Criar, editar, listar e pesquisar culturas por grupo.
- Filtrar por **Todas**, **Validadas no manual** e **Pendentes**.
- Inativar registros sem apagá-los definitivamente (*soft delete*).
- Exibir culturas inativas, reativá-las e usar **Desfazer** na notificação.
- Acompanhar indicadores de culturas ativas, validadas e grupos cadastrados.

> 💡 **O que é soft delete?** É a inativação lógica de um registro. Em vez de removê-lo permanentemente, o sistema mantém seus dados e permite reativá-lo.

### 2. 🧪 Cadastro de análises de solo

**API:** `/api/v1/analises-solo`

O cadastro reúne dados da amostra e resultados do laboratório.

| Categoria | Informações registradas |
| --- | --- |
| 📍 Identificação | Produtor, propriedade, talhão, data de coleta e laboratório. |
| 🧫 Acidez | pH em água e índice SMP. |
| 🌱 Características do solo | Matéria orgânica (M.O.) e teor de argila. |
| 🧪 Nutrientes e elementos | Fósforo (P), potássio (K), cálcio (Ca), magnésio (Mg) e alumínio (Al). |
| 🌾 Vínculo agrícola | Cultura ativa associada à análise. |

A listagem também permite **filtrar análises por cultura**.

### 3. 📊 Interpretação agronômica

**Endpoint:**

```http
GET /api/v1/analises-solo/{id}/interpretacao?prnt=80
```

- `{id}`: identificador da análise cadastrada.
- `prnt=80`: exemplo de **Poder Relativo de Neutralização Total (PRNT)** de 80% do corretivo.

A interpretação contempla:

1. **Classificação:** argila, matéria orgânica, fósforo (P) e potássio (K).
2. **Indicadores químicos:** soma de bases (SB) e capacidade de troca de cátions efetiva (CTC efetiva).
3. **Calagem:** cálculo pelo método SMP, com referência de pH 6,0 e ajuste conforme o PRNT informado.
4. **Adubação:** recomendação de N, P₂O₅ e K₂O em kg/ha.
5. **Conversão:** estimativa das quantidades de fertilizantes comerciais.

```mermaid
flowchart TD
    A[📋 Dados da análise] --> B[📊 Classificação dos indicadores]
    A --> C[🧮 SB e CTC efetiva]
    A --> D[🪨 Calagem por SMP e PRNT]
    A --> E[🌱 Recomendação de N, P₂O₅ e K₂O]
    E --> F[📦 Fertilizantes comerciais]
    B --> G[🖨️ Visualização do resultado]
    C --> G
    D --> G
    F --> G
```

### 4. 📦 Conversão em fertilizantes comerciais

| Fertilizante | Composição considerada | Nutriente principal |
| --- | --- | --- |
| **Ureia** | 45% de N | Nitrogênio |
| **MAP** | 11-52-00 | Nitrogênio e fósforo (P₂O₅) |
| **Superfosfato simples (SFS)** | 18% de P₂O₅ | Fósforo |
| **Cloreto de potássio (KCl)** | 60% de K₂O | Potássio |

O cálculo da ureia pode, opcionalmente, **descontar o nitrogênio fornecido pelo MAP**, evitando contabilizar esse aporte duas vezes.

**Como entender os números?** Na formulação `11-52-00`, os valores indicam, respectivamente, as porcentagens de **N**, **P₂O₅** e **K₂O**.

> 📏 **Unidade de leitura:** `kg/ha` significa quilogramas por hectare. As quantidades apresentadas dependem dos dados da análise e das regras agronômicas aplicadas.

### 5. 🖨️ Visualização e impressão

A interpretação pode ser aberta em um **modal** (janela sobre a tela principal), preparado para impressão ou para uso da opção **Salvar como PDF** do navegador.


---

## 🔌 Endpoints da API REST

URL base em desenvolvimento: `http://localhost:8080/api/v1`

### Culturas (`/culturas`)

| Método | Endpoint | Descrição | Query Params |
| :--- | :--- | :--- | :--- |
| `GET` | `/culturas` | Lista culturas cadastradas (por padrão apenas ativas). | `grupo` *(opcional)*, `incluirInativas` *(opcional, padrão `false`)* |
| `GET` | `/culturas/{id}` | Busca uma cultura pelo ID. | — |
| `POST` | `/culturas` | Cadastra uma nova cultura. | — |
| `PUT` | `/culturas/{id}` | Atualiza os dados de uma cultura existente. | — |
| `DELETE` | `/culturas/{id}` | Inativa uma cultura (*soft delete*). | — |
| `PATCH` | `/culturas/{id}/reativar` | Reativa uma cultura inativada. | — |

### Análises de Solo e Interpretação (`/analises-solo`)

| Método | Endpoint | Descrição | Query Params |
| :--- | :--- | :--- | :--- |
| `GET` | `/analises-solo` | Lista análises de solo cadastradas. | `culturaId` *(opcional)* |
| `GET` | `/analises-solo/{id}` | Busca uma análise de solo pelo ID. | — |
| `POST` | `/analises-solo` | Registra uma nova análise de solo vinculada a uma cultura ativa. | — |
| `PUT` | `/analises-solo/{id}` | Atualiza os dados de uma análise de solo. | — |
| `DELETE` | `/analises-solo/{id}` | Exclui permanentemente uma análise de solo. | — |
| `GET` | `/analises-solo/{id}/interpretacao` | Retorna classificações, SB, CTC efetiva, calagem (SMP/PRNT), recomendação de NPK e conversão em fertilizantes comerciais. | `prnt` *(opcional, padrão `80`)* |


## 🚀 Como executar localmente

### ✅ Pré-requisitos

Antes de começar, instale:

- **Java 25** e **Maven** (ou utilize o Maven Wrapper, se presente).
- **Node.js 20 ou superior** e **npm**.
- **Docker Desktop** com Docker Compose disponível.
- Um editor de código, como o VS Code (opcional).

> 💡 **Dica para iniciantes:** execute os comandos em um terminal aberto na pasta do projeto. O banco, o back-end e o front-end são processos separados.

### Passo 1. 🐘 Iniciar o banco de dados

No terminal, entre na pasta do back-end:

```bash
cd backend
```

Inicie os serviços definidos no arquivo `docker-compose.yml`:

```bash
docker compose up -d
```

O parâmetro `-d` inicia os contêineres em segundo plano.

### Passo 2. ☕ Iniciar o back-end

Ainda na pasta `backend/`, execute:

**Linux/macOS (com Maven Wrapper):**

```bash
./mvnw spring-boot:run
```

**Windows (PowerShell, com Maven Wrapper):**

```powershell
.\mvnw.cmd spring-boot:run
```

**Alternativa com Maven instalado:**

```bash
mvn spring-boot:run
```

A API está prevista para rodar em `http://localhost:8080`.

> ⚠️ Se o banco ou a API não iniciar, confira as variáveis de conexão configuradas no back-end e os logs do terminal. O `docker-compose.yml` precisa estar configurado para o ambiente local.

### Passo 3. 💻 Preparar o front-end

Abra **outro terminal**, a partir da raiz do repositório:

```bash
cd frontend
npm install
```

Crie o arquivo `frontend/.env` com o conteúdo:

```dotenv
VITE_API_URL=http://localhost:8080/api/v1
```

Essa variável informa ao front-end o endereço base da API.

### Passo 4. ▶️ Abrir a aplicação

No terminal do front-end, execute:

```bash
npm run dev
```

Acesse **http://localhost:5173** no navegador (porta padrão do Vite, caso esteja disponível).

### ✅ Checklist rápido

- [ ] PostgreSQL iniciado pelo Docker Compose.
- [ ] Back-end iniciado sem erros.
- [ ] Arquivo `frontend/.env` criado com a URL da API.
- [ ] Dependências do front-end instaladas.
- [ ] `npm run dev` em execução.
- [ ] Página aberta no endereço informado pelo Vite.

## 🧭 Referência rápida da API

| Recurso | Caminho | Finalidade |
| --- | --- | --- |
| 🌾 Culturas | `/api/v1/culturas` | Gestão de culturas agrícolas. |
| 🧪 Análises | `/api/v1/analises-solo` | Gestão de análises de solo. |
| 📊 Interpretação | `/api/v1/analises-solo/{id}/interpretacao?prnt=80` | Consultar a interpretação de uma análise. |

> ℹ️ Esta tabela apresenta os caminhos informados para o projeto, não uma documentação completa de todos os métodos HTTP e formatos de resposta.

## 📚 Glossário para iniciantes

| Termo | Significado |
| --- | --- |
| **API REST** | Interface que permite ao front-end solicitar ou enviar dados ao back-end. |
| **Front-end** | Parte visual do sistema, utilizada no navegador. |
| **Back-end** | Parte que processa solicitações, executa regras e acessa o banco. |
| **CRUD** | Criar, consultar, atualizar e excluir registros. |
| **Migração** | Alteração versionada na estrutura do banco de dados. |
| **SMP** | Índice utilizado no método de estimativa da necessidade de calagem. |
| **PRNT** | Indicador do poder de neutralização e da reatividade de um corretivo. |
| **NPK** | Nitrogênio (N), fósforo (P) e potássio (K), expressos nas recomendações conforme as unidades indicadas. |
| **Mehlich-1** | Método de extração usado em análises químicas de solo. |

## ⚠️ Nota técnica importante

Os cálculos de calagem e recomendação de nutrientes têm **caráter de referência técnica** e são baseados nos parâmetros do **Manual CQFS-RS/SC (2016)**.

**A recomendação final para aplicação em campo deve ser validada por profissional habilitado**, considerando as condições locais, o histórico da área e as características da cultura.

---

**🌱 SoloTech** · Tecnologia para organizar informações do solo e apoiar decisões agronômicas.
