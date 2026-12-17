# SoloTech

Sistema web de análise e interpretação de solos para RS/SC. Este repositório contém a fundação técnica da V1; **não contém recomendações agronômicas implementadas**. As tabelas e regras do Manual RS/SC 2016 deverão ser transcritas, referenciadas e validadas antes de liberar cálculos.

## Arquitetura

- `solotech-backend/`: Java 25, Spring Boot 4.2.0, Maven, Spring Data JPA, PostgreSQL e Flyway.
- `solotech-frontend/`: Next.js App Router, React, TypeScript e Material UI.
- `compose.yaml`: PostgreSQL local na porta 5433 do Windows, mapeada para 5432 no container.

## Pré-requisitos

- JDK 25 (confirme com `java -version`)
- Node.js >= 20.9 (recomendado: versão LTS atual)
- npm
- Docker Desktop com mecanismo Linux/WSL2 ativo
- IntelliJ IDEA e Visual Studio Code

## 1. Configurar variáveis

Na raiz, copie `.env.example` para `.env` e ajuste as credenciais. Não versione `.env`.

PowerShell:
```powershell
Copy-Item .env.example .env
```

## 2. Subir PostgreSQL

Na raiz:
```powershell
docker compose up -d
docker compose ps
docker compose logs -f postgres
```

Conexão local:
- Host: `localhost`
- Porta: `5433`
- Banco: `solotech`
- Usuário/senha: valores definidos em `.env`

Para parar:
```powershell
docker compose down
```
Para apagar também os dados persistidos (ação destrutiva):
```powershell
docker compose down -v
```

## 3. Executar backend

Abra `solotech-backend` no IntelliJ como projeto Maven. Configure o Project SDK e o Maven Runner para JDK 25.

PowerShell:
```powershell
cd solotech-backend
.\mvnw.cmd spring-boot:run
```
Se o Maven Wrapper ainda não existir no projeto, gere-o uma vez com Maven instalado:
```powershell
mvn wrapper:wrapper
```
Alternativamente, crie o projeto pelo Spring Initializr e mantenha os arquivos-fonte deste repositório. A API ficará em `http://localhost:8080`.

Teste:
```powershell
Invoke-RestMethod http://localhost:8080/api/v1/health
Invoke-RestMethod http://localhost:8080/actuator/health
```

## 4. Executar frontend

Abra uma segunda janela do terminal:
```powershell
cd solotech-frontend
Copy-Item .env.local.example .env.local
npm install
npm run dev
```
Acesse `http://localhost:3000`.

## IDEs

### IntelliJ IDEA
1. `File > Open` e selecione `solotech-backend`.
2. Importe como Maven project.
3. `File > Project Structure > Project SDK`: JDK 25.
4. Em `Settings > Build Tools > Maven > Runner`, selecione JRE 25.
5. Execute `SoloTechBackendApplication`.

### VS Code
Abra a pasta raiz `solotech`. Instale:
- Extension Pack for Java (Microsoft)
- Spring Boot Extension Pack (VMware)
- Extension Pack for Java Test Runner (opcional)
- ESLint (Microsoft)
- Prettier (opcional)
- Docker (Microsoft)

Use dois terminais integrados, um para backend e outro para frontend.

## Endpoints iniciais

- `GET /api/v1/health`: verificação simples da API.
- `GET /api/v1/culturas`: lista culturas cadastradas e validadas no banco (inicialmente vazia).
- `GET /actuator/health`: saúde da aplicação e dependências.

## Decisões importantes

1. A lista completa de culturas não é inventada nem preenchida com dados genéricos. Será cadastrada após conferir o escopo e as tabelas do manual.
2. Nenhum cálculo de calagem/adubação está ativo nesta fundação.
3. Não usar valores de exemplo para emitir laudo real.
4. A tabela `manual_referencia` registra a edição e a fonte; as futuras regras terão versão, página/tabela e status de validação.
5. A autenticação Google será implementada antes de disponibilizar dados de usuários. Nesta fundação, a API é de desenvolvimento e não deve ser publicada na internet.
6. O frontend ainda não implementa login, cadastro de análises, impressão ou recomendações.

## Próximos marcos

1. Confirmar conexão frontend/backend/PostgreSQL.
2. Cadastrar e validar culturas e grupos conforme o manual.
3. Modelar análise laboratorial e unidades.
4. Implementar regras com testes de referência e revisão agronômica.
5. Só então liberar interpretação e geração de laudos.
