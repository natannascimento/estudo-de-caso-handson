---
marp: false
---

# Hierarquias AWS – Opções de Governança para ANN Traders

Este documento descreve duas propostas de hierarquia AWS para atender aos requisitos da ANN Traders.  
Ambas incluem governança, rastreamento de custos, segurança e escalabilidade.

---

# OPÇÃO 1 — Multi‑Account com AWS Organizations (Modelo AWS Well-Architected)

## Visão Geral
Nesta abordagem, cada unidade de negócio (BU) possui suas próprias contas, isolando workloads, custos, permissões e políticas de maneira clara.  
As contas são organizadas dentro de Organizational Units (OUs).

## Estrutura Proposta

Root  
└── Security OU  
│     ├── Logging Account  
│     └── Audit Account  
│  
└── Shared Services OU  
│     ├── Networking Account  
│     └── CICD Account  
│  
└── Workloads OU  
      ├── BU-Vestuário Account  
      │       ├── Produtos  
      │       ├── Marketing  
      │       └── Vendas  
      │  
      └── BU-Esportes Account  
              ├── Produtos  
              ├── Marketing  
              └── Vendas  

## Características
- Custos isolados por conta  
- Segurança mais rígida (SCPs por OU)  
- Auditoria centralizada em Logging Account  
- Ideal para empresas distribuídas em muitos países

## Vantagens
- Isolamento forte entre unidades de negócio  
- Rastreamento de custos simples e direto  
- Menor risco de impacto entre equipes  
- Facilita controles de compliance  
- Recomendado pela AWS para organizações grandes

## Desvantagens
- Exige mais administração  
- Implantação inicial mais complexa  
- Equipes podem exigir mais suporte

---

# OPÇÃO 2 — Single‑Account com Governança baseada em Tags (Tag‑Driven Governance)

## Visão Geral
Todos os workloads compartilham a mesma conta AWS.  
A separação entre unidades de negócio e departamentos é feita exclusivamente através de tags obrigatórias.

## Estrutura Proposta

Single AWS Account  
└── Todos os recursos organizados por tags:  
      - BusinessUnit  
      - Department  
      - Project  
      - Environment  
      - Owner  
      - Application  

## Exemplo de Agrupamento
- Grupo 1: recursos com `BusinessUnit=Vestuário`  
- Grupo 2: recursos com `BusinessUnit=Esportes`  
- Grupo 3: recursos do projeto `Project=EcommerceRevamp`  
- Grupo 4: recursos do novo projeto `Project=FeedbackApp`

## Características
- Governança simplificada  
- Custos rastreados via Cost Explorer (tag-based)  
- IAM com acesso baseado em tags  
- Estrutura flexível para pequenos times

## Vantagens
- Fácil de administrar  
- Menor sobrecarga operacional  
- Ideal para equipes reduzidas  
- Mais rápido para implementar

## Desvantagens
- Custos precisam de “tag discipline” (disciplina rigorosa de tags)  
- Riscos de recursos sem tags (dificulta relatórios)  
- Todas as equipes operam dentro da mesma conta  
- Segurança mais complexa de isolar

---

# COMPARAÇÃO ENTRE AS OPÇÕES

| Critério                   | Multi‑Account | Single‑Account com Tags |
|---------------------------|--------------|--------------------------|
| Isolamento de Custos     | Excelente    | Médio (depende de tags) |
| Segurança                | Alta         | Média                   |
| Complexidade Inicial     | Maior        | Menor                   |
| Governança               | Forte        | Baseada em disciplina   |
| Escalabilidade           | Muito Alta   | Média                   |
| Ideal para...           | Grandes empresas | Equipes pequenas |

---

# SOLUÇÃO RECOMENDADA

## **Recomendação: Opção 1 — Multi‑Account com AWS Organizations**

### Justificativa
A ANN Traders:  
- opera em **+40 países**  
- possui **duas unidades de negócio grandes** (Vestuário e Esportes)  
- cada BU possui **três departamentos diferentes**  
- está expandindo para **50 países**  
- precisa de governança forte e controle de custos por BU e departamento  

Dado o porte da empresa e a exigência de rastreamento granular de custos, a arquitetura multi‑account:

- simplifica o rastreamento financeiro  
- reduz riscos de impacto entre workloads  
- aumenta segurança com SCPs  
- facilita escalabilidade internacional  
- é alinhada ao AWS Well‑Architected Framework (pilar de Governança e Segurança)

### Conclusão  
A Opção 1 atende melhor aos requisitos de governança, segurança, escalabilidade e controle financeiro da ANN Traders.

