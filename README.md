# Estudo de Caso Hands-On — ANN E-commerce

Projeto full stack de e-commerce com **frontend Angular** e **backend Spring Boot**, com autenticação via **AWS Cognito** (no frontend) e integração com **AWS SNS** no backend para publicação de eventos de criação de produtos.

## Objetivo do projeto

Este repositório serve como estudo de caso prático para:

- Implementar CRUD de produtos;
- Proteger rotas no frontend com autenticação;
- Integrar backend com banco relacional (PostgreSQL);
- Publicar notificações de domínio (criação de produto) em tópico SNS.

## Arquitetura (visão geral)

```text
[Angular 19 SPA]
   |  HTTP (REST + JWT)
   v
[Spring Boot API]
   |\
   | \-- JPA/Hibernate --> [PostgreSQL]
   |
   \---- AWS SDK v2 --> [SNS Topic]
```

## Stack e tecnologias

### Frontend (`frontend/ann-ecommerce-frontend`)

- Angular 19
- Angular Material / CDK
- AWS Amplify Auth (Cognito)
- RxJS

### Backend (`backend`)

- Java 21
- Spring Boot 3.4
- Spring Web
- Spring Data JPA
- PostgreSQL Driver
- AWS SDK v2 (SNS, Auth, Regions)

## Estrutura do repositório

```text
.
├── backend/                       # API REST em Spring Boot
│   ├── src/main/java/...          # Controller, service, model, config
│   └── src/main/resources/        # application.properties
├── frontend/
│   └── ann-ecommerce-frontend/    # SPA Angular
├── docs/                          # Documentação de governança e estratégia
├── notes/                         # Anotações de planejamento e execução
└── README.md                      # Este documento
```

## Funcionalidades implementadas

- Login de usuário via Cognito;
- Fluxo de reset de senha no frontend;
- Guarda de rotas autenticadas (`AuthGuard`);
- CRUD completo de produtos;
- Publicação de evento SNS ao criar produto.

## Rotas do frontend

- `/login`
- `/forgot-password`
- `/confirm-reset`
- `/reset-password`
- `/products`
- `/products/:id`
- `/products/add`
- `/products/edit/:id`

> As rotas de produtos estão protegidas por autenticação.

## API REST (backend)

Base path: `/products`

- `GET /products` — lista produtos
- `GET /products/{id}` — detalha produto
- `POST /products` — cria produto
- `PUT /products/{id}` — atualiza produto
- `DELETE /products/{id}` — remove produto

### Exemplo de payload (`POST` / `PUT`)

```json
{
  "name": "Teclado Mecânico",
  "description": "Switch brown, ABNT2",
  "price": 299.9,
  "category": "Periféricos"
}
```

## Pré-requisitos

- Node.js 20+ e npm
- Angular CLI 19 (opcional global)
- Java 21
- Maven 3.9+ (ou usar `./mvnw`)
- PostgreSQL 14+
- Conta AWS com permissões para Cognito (frontend) e SNS (backend)

## Configuração de ambiente

### Backend

O backend lê configurações por variáveis de ambiente:

- `DB_HOST`
- `DB_PORT`
- `DB_NAME`
- `DB_USER`
- `DB_PASSWORD`
- `AWS_REGION`
- `SNS_TOPIC_ARN`

Exemplo:

```bash
export DB_HOST=localhost
export DB_PORT=5432
export DB_NAME=ann_ecommerce
export DB_USER=postgres
export DB_PASSWORD=postgres
export AWS_REGION=us-west-2
export SNS_TOPIC_ARN=arn:aws:sns:us-west-2:123456789012:ann-products
```

### Frontend

Arquivo principal de ambiente:

- `frontend/ann-ecommerce-frontend/src/environments/environment.ts`

Configurações esperadas:

- `apiBaseUrl`
- `amplify.userPoolId`
- `amplify.userPoolClientId`

> Para produção, revisar `environment.prod.ts`.

## Como executar localmente

### 1) Subir backend

```bash
cd backend
./mvnw spring-boot:run
```

API local padrão: `http://localhost:8080`

### 2) Subir frontend

Em outro terminal:

```bash
cd frontend/ann-ecommerce-frontend
npm install
npm start
```

App local padrão: `http://localhost:4200`

## Build e testes

### Frontend

```bash
cd frontend/ann-ecommerce-frontend
npm run build
npm test
```

### Backend

```bash
cd backend
./mvnw test
./mvnw package
```

## Observações importantes

- O backend está com `spring.jpa.hibernate.ddl-auto=update` (conveniente para desenvolvimento).
- O CORS está liberado no controller (`@CrossOrigin`) e pode precisar endurecimento para produção.
- Os arquivos de ambiente do frontend atualmente já contêm IDs de Cognito e URL de API; ajuste conforme seu ambiente/conta AWS.

## Roadmap sugerido

- Adicionar validação de entrada (Bean Validation) no backend;
- Padronizar tratamento de exceções com `@ControllerAdvice`;
- Adicionar paginação/filtro em listagem de produtos;
- Incluir testes de integração para API;
- Configurar pipeline CI/CD com lint, test e build automáticos.

## Licença

Definir licença oficial do projeto (ex.: MIT, Apache-2.0) antes de publicação pública.
