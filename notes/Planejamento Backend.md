Show, Natan — bora montar isso do jeito **profissional**, direto, padrão enterprise, e pronto pra rodar no **ECS + API Gateway + RDS PostgreSQL + SNS**, exatamente como o estudo de caso pede.

Vou montar tudo em etapas pequenas e claras, pra você só copiar–colar e depois rodar.

---

# ✔ 1) Criar o projeto Spring Boot (estrutura base)

Use o Spring Initializr:

• Spring Boot 3.x  
• Language: Java  
• Packaging: Jar  
• Java 17 ou 21  
• Dependências:

- Spring Web  
- Spring Data JPA  
- PostgreSQL Driver  
- Spring Validation  
- Spring Boot Actuator  
- Lombok (opcional, mas recomendado)  

Depois extraia o projeto no diretório backend.

---

# ✔ 2) Estrutura profissional do backend

Vou montar a estrutura assim:

```
src/main/java/com/anntraders/ecommerce
 ├── controller
 │     └── ProductController.java
 ├── service
 │     └── ProductService.java
 │     └── ProductServiceImpl.java
 ├── repository
 │     └── ProductRepository.java
 ├── model
 │     └── Product.java
 ├── config
 │     └── SNSConfig.java
 └── AnnEcommerceApplication.java
```

---

# ✔ 3) Model Product (compatível com Angular)

`Product.java`

```
package com.anntraders.ecommerce.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Entity
@Table(name = "products")
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String description;

    @Column(nullable = false)
    private Double price;

    @Column(nullable = false)
    private String category;
}
```

---

# ✔ 4) Repository

`ProductRepository.java`

```
package com.anntraders.ecommerce.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.anntraders.ecommerce.model.Product;

public interface ProductRepository extends JpaRepository<Product, String> {
}
```

---

# ✔ 5) Service (interface)

`ProductService.java`

```
package com.anntraders.ecommerce.service;

import com.anntraders.ecommerce.model.Product;
import java.util.List;

public interface ProductService {

    Product create(Product product);

    Product update(String id, Product product);

    void delete(String id);

    Product findById(String id);

    List<Product> findAll();
}
```

---

# ✔ 6) ServiceImpl com SNS (produto criado)

`ProductServiceImpl.java`

```
package com.anntraders.ecommerce.service;

import com.anntraders.ecommerce.model.Product;
import com.anntraders.ecommerce.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import software.amazon.awssdk.services.sns.SnsClient;
import software.amazon.awssdk.services.sns.model.PublishRequest;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ProductServiceImpl implements ProductService {

    private final ProductRepository repository;
    private final SnsClient snsClient;

    private final String topicArn = System.getenv("SNS_TOPIC_ARN");

    @Override
    public Product create(Product product) {
        Product saved = repository.save(product);

        snsClient.publish(PublishRequest.builder()
                .topicArn(topicArn)
                .message("Novo produto criado: " + saved.getName())
                .build());

        return saved;
    }

    @Override
    public Product update(String id, Product product) {
        Product existing = findById(id);

        existing.setName(product.getName());
        existing.setDescription(product.getDescription());
        existing.setPrice(product.getPrice());
        existing.setCategory(product.getCategory());

        return repository.save(existing);
    }

    @Override
    public void delete(String id) {
        repository.deleteById(id);
    }

    @Override
    public Product findById(String id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Produto não encontrado"));
    }

    @Override
    public List<Product> findAll() {
        return repository.findAll();
    }
}
```

---

# ✔ 7) Controller REST

`ProductController.java`

```
package com.anntraders.ecommerce.controller;

import com.anntraders.ecommerce.model.Product;
import com.anntraders.ecommerce.service.ProductService;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/products")
@RequiredArgsConstructor
@CrossOrigin // opcional — API Gateway pode lidar com CORS
public class ProductController {

    private final ProductService service;

    @GetMapping
    public List<Product> findAll() {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public Product findById(@PathVariable String id) {
        return service.findById(id);
    }

    @PostMapping
    public Product create(@RequestBody Product product) {
        return service.create(product);
    }

    @PutMapping("/{id}")
    public Product update(@PathVariable String id, @RequestBody Product product) {
        return service.update(id, product);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable String id) {
        service.delete(id);
    }
}
```

---

# ✔ 8) Configurar SNS Client

`SNSConfig.java`

```
package com.anntraders.ecommerce.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import software.amazon.awssdk.auth.credentials.DefaultCredentialsProvider;
import software.amazon.awssdk.regions.Region;
import software.amazon.awssdk.services.sns.SnsClient;

@Configuration
public class SNSConfig {

    @Bean
    public SnsClient snsClient() {
        return SnsClient.builder()
                .region(Region.of(System.getenv("AWS_REGION")))
                .credentialsProvider(DefaultCredentialsProvider.create())
                .build();
    }
}
```

---

# ✔ 9) application.properties (para conectar ao RDS)

```
spring.datasource.url=jdbc:postgresql://${DB_HOST}:${DB_PORT}/${DB_NAME}
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true

server.port=8080
```

Na AWS ECS, você passa as variáveis de ambiente no Task Definition.

---

# ✔ 10) Dockerfile para rodar no ECS

`Dockerfile`

```
FROM eclipse-temurin:21-jdk

WORKDIR /app

COPY target/*.jar app.jar

EXPOSE 8080

ENTRYPOINT ["java", "-jar", "app.jar"]
```

---

# ✔ 11) Comandos para gerar e subir imagem no ECR

Build:

```
mvn clean package -DskipTests
```

Login no ECR:

```
aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin <ACCOUNT_ID>.dkr.ecr.us-east-1.amazonaws.com
```

Build Docker:

```
docker build -t ann-backend .
```

Tag:

```
docker tag ann-backend:latest <ACCOUNT_ID>.dkr.ecr.us-east-1.amazonaws.com/ann-backend:latest
```

Push:

```
docker push <ACCOUNT_ID>.dkr.ecr.us-east-1.amazonaws.com/ann-backend:latest
```

---

# ✔ 12) Depois disso, próximos passos AWS:

1) Criar Task Definition apontando para essa imagem  
2) Criar ECS Service (Fargate)  
3) Criar Load Balancer (ALB) para ECS  
4) Criar API Gateway HTTP → ALB  
5) Atualizar Angular com o API Gateway URL  
6) Testar fluxo completo  
7) Criar métricas, logs, notificações  

---

# 🎯 Pronto para o próximo passo?
Posso te guiar agora em:

• Montar o `pom.xml` completo  
• Criar script SQL inicial para a tabela  
• Criar Task Definition do ECS passo a passo  
• Montar o API Gateway com integração ALB  
• Configurar variáveis de ambiente corretamente  

Só me dizer qual você quer continuar.