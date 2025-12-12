---
marp: false
---

# Tagging Strategy – ANN Traders

## Objetivo
Este documento define o padrão oficial de tags utilizadas para organização, rastreamento de custos, governança, automação e conformidade na AWS.  
A estratégia contempla recursos do e‑commerce (implementação prática) e do novo projeto “FeedbackApp” (governança).

---

## 1. Tags Obrigatórias

### **BusinessUnit**
- Exemplo: `Vestuário`, `Esportes`
- Uso: rastrear custos por unidade de negócio.
- Aplicação:
  - SPA Angular (E-commerce): `Vestuário`
  - API Java (E-commerce): `Vestuário`
  - FeedbackApp: `Esportes`

### **Department**
- Exemplo: `Produtos`, `Marketing`, `Vendas`
- Uso: alocação de custos por departamento.
- Aplicação:
  - SPA Angular: `Vendas`
  - API Java: `Produtos`
  - RDS: `Produtos`
  - FeedbackApp: `Produtos`

### **Project**
- Exemplo: `EcommerceRevamp`, `FeedbackApp`
- Uso: rastreamento de custos de projetos.
- Aplicação:
  - SPA Angular: `EcommerceRevamp`
  - API Java: `EcommerceRevamp`
  - RDS: `EcommerceRevamp`
  - ECS Service: `EcommerceRevamp`
  - ECR Repo: `EcommerceRevamp`
  - FeedbackApp: `FeedbackApp`

### **Environment**
- Valores: `Dev`, `Test`, `Prod`
- Uso: identificar ambientes e permitir automação.
- Aplicação:
  - SPA Angular: `Prod`
  - API Java: `Prod`
  - RDS: `Prod`
  - FeedbackApp: `Test`

### **Owner**
- Exemplo: `joao.santos`, `ana.souza`
- Uso: localizar responsável direto pelo recurso.
- Aplicação:
  - Todos os recursos do E-commerce: `seu.nome`
  - FeedbackApp: `seu.nome`

### **Application**
- Exemplo: `frontend`, `catalog-api`, `product-service`
- Aplicação:
  - SPA Angular: `frontend-ecommerce`
  - API Java: `catalog-api`
  - ECS Service: `catalog-api-service`
  - ECR Repo: `catalog-api-repo`
  - RDS: `product-db`
  - FeedbackApp: `feedback-api` (conceitual, somente governança)

---

## 2. Tags Recomendadas

### **CostCenter**
- Exemplo: `CC-6532`

### **BackupPolicy**
- Exemplo: `Daily`, `Weekly`
- Aplicação:
  - RDS: `Daily`
  - ECS Service: `None`
  - FeedbackApp VMs (conceitual): `Weekly`

### **SecurityLevel**
- Exemplo: `Low`, `Medium`, `High`
- Aplicação:
  - API Java: `High`
  - RDS: `High`
  - SPA Angular: `Medium`

---

## 3. Padrões de Nome e Formato

- Tag sempre com a primeira letra maiúscula.
- Valores em PascalCase ou camelCase, sem espaços.
- Evitar caracteres especiais.
- Tags devem ser aplicadas no momento da criação do recurso.

---

## 4. Exemplos Reais de Tags Usadas no Projeto

### **SPA Angular (CloudFront + S3)**
- BusinessUnit=Vestuário
- Department=Vendas
- Project=EcommerceRevamp
- Environment=Prod
- Owner=seu.nome
- Application=frontend-ecommerce
- SecurityLevel=Medium

### **API Java (ECS Fargate)**
- BusinessUnit=Vestuário
- Department=Produtos
- Project=EcommerceRevamp
- Environment=Prod
- Owner=seu.nome
- Application=catalog-api
- SecurityLevel=High



### **RDS (PostgreSQL)**
- BusinessUnit=Vestuário
- Department=Produtos
- Project=EcommerceRevamp
- Environment=Prod
- Owner=seu.nome
- Application=product-db
- BackupPolicy=Daily
- SecurityLevel=High



### **ECS Service**
- BusinessUnit=Vestuário
- Department=Produtos
- Project=EcommerceRevamp
- Environment=Prod
- Owner=seu.nome
- Application=catalog-api-service



### **ECR Repository**

 - BusinessUnit=Vestuário
 - Department=Produtos
 - Project=EcommerceRevamp
 - Environment=Prod
 - Owner=seu.nome
 - Application=catalog-api-repo

 

### **Recurso do Novo Projeto (FeedbackApp) – Governança**

- BusinessUnit=Esportes
- Department=Produtos
- Project=FeedbackApp
- Environment=Test
- Owner=seu.nome
- Application=feedback-api
- BackupPolicy=Weekly
- SecurityLevel=Medium

---

## 5. Regras Gerais

- Nenhum recurso crítico deve ser criado sem as tags obrigatórias.
- Recursos do novo projeto “FeedbackApp” devem conter obrigatoriamente a tag `Project=FeedbackApp`.
- Regras de conformidade serão futuramente validadas via AWS Config.
- Recursos de produção devem ter níveis de segurança adequados (`SecurityLevel=High` onde aplicável).
- A tag `Environment` deve sempre refletir o estado real do recurso.

---




