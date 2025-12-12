# Plano de Governança do Novo Projeto – FeedbackApp

## Objetivo
O projeto “FeedbackApp” tem como objetivo coletar feedback de clientes em fase de testes.  
A empresa deseja capturar todos os custos relacionados ao projeto, garantir conformidade de nomeação e dimensionamento de máquinas virtuais e identificar automaticamente recursos fora do padrão.

O escopo deste documento é **apenas governança e planejamento**, não implantação.

---

# 1. Rastreamento de Custos

O projeto utilizará **tagging obrigatório** para permitir filtragem precisa no AWS Cost Explorer.  
Todas as cargas de trabalho devem incluir as seguintes tags:

- Project=FeedbackApp
- BusinessUnit=Esportes
- Department=Produtos
- Environment=Test
- Owner=seu.nome
- Application=feedback-api



### Como os custos serão rastreados:
- Uso do AWS Cost Explorer filtrando pela tag `Project=FeedbackApp`
- Tags estarão habilitadas como **Cost Allocation Tags**  
- Criação de **AWS Budgets** específicos para o projeto (Custo mensal máximo definido pela BU)  
- Relatórios automáticos enviados à equipe de TI e ao CFO  
- Todas as VMs e serviços em Test devem possuir `Environment=Test`

---

# 2. Nomeação de Recursos (Naming Standard)

Todos os recursos do projeto devem seguir o padrão:

### Formato Geral
feedbackapp-{tipo}-{ambiente}-{número}



### Exemplos
- VM: `feedbackapp-vm-test-01`  
- Security Group: `feedbackapp-sg-test`  
- IAM Role: `feedbackapp-role-test`  
- Lambda: `feedbackapp-lambda-email`  
- SQS: `feedbackapp-queue`  

### Objetivos do padrão:
- Identificar rapidamente o projeto
- Facilitar auditoria e automação
- Evitar recursos sem identificação clara

---

# 3. Dimensionamento das Máquinas Virtuais

Durante a fase de testes, somente instâncias de **baixo custo** serão permitidas.

### Tipos de instância autorizados:
- `t3.micro`
- `t3.small`

Motivos:
- Baixo custo (requisito solicitado pelo CFO)
- Capacidade suficiente para workloads de teste
- Compatível com o pilar de Custo do AWS Well‑Architected

### Regras:
- Nenhuma VM pode ser criada acima de `t3.small`
- Se mais capacidade for necessária, deve ser solicitada via Change Request
- Ambientes de Teste não podem usar instâncias burstables acima de `t3.small`

---

# 4. Compliance e Monitoramento com AWS Config

O projeto deve identificar automaticamente qualquer recurso que não siga os padrões definidos.

### Regras AWS Config a serem aplicadas:

#### Regra 1 – Tag obrigatória “Project=FeedbackApp”
Detecta recursos sem a tag do projeto.  
- Regra: `required-tags`

#### Regra 2 – Tipo de instância permitido
Somente `t3.micro` e `t3.small`  
- Regra customizada:  
  - Verifica `InstanceType`  
  - Marca como NON_COMPLIANT qualquer outro tipo

#### Regra 3 – Naming Standard
Nome deve começar com `feedbackapp-`  
- Regra customizada baseada em pattern enforcement

#### Regra 4 – Backup habilitado (se aplicável)
Caso haja recursos com armazenamento persistente  
- Regra: `ec2-instance-managed-by-systems-manager` (ou regra customizada de backup tag)

### Notificações
Quando um recurso estiver **NON_COMPLIANT**, será enviada notificação via:
- SNS  
- E-mail para o administrador do projeto  

---

# 5. Segurança e Controles

- Todas as VMs do projeto devem ficar em rede de teste, isolada de produção  
- IAM deve usar permissões mínimas possíveis (least privilege)  
- Autenticação deve passar pelo SSO corporativo  
- Acesso ao projeto é restrito à BU de Esportes e ao time de Produtos  
- Logs de API devem ser enviados ao CloudTrail

---

# 6. Integração com os Pilares do AWS Well‑Architected

### **1. Operational Excellence**
- Naming padrão facilita automação  
- Config Rules alertam problemas em tempo real  
- Documentação clara e rastreamento padronizado  

### **2. Security**
- SSO habilitado  
- Tags para ownership e auditoria  
- VPC isolada para Test  

### **3. Reliability**
- Padrão de nomes e instâncias simplifica troubleshooting  
- Alertas automáticos de não conformidade  

### **4. Performance Efficiency**
- Instâncias pequenas apropriadas para Test  
- Padronização permite crescimento controlado  

### **5. Cost Optimization**
- Uso restrito a t3.micro e t3.small  
- Budgets por projeto  
- Rastreamento por tags  

### **6. Sustainability**
- Instâncias de baixo consumo  
- Redução de recursos não utilizados via monitoramento automático  

---

# 7. Conclusão

Este plano garante que o projeto “FeedbackApp” seja:
- econômico  
- padronizado  
- auditável  
- facilmente rastreável  
- compatível com os pilares Well‑Architected  

O escopo aqui é somente governança.  
