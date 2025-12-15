package com.ann_ecommerce.backend.service;

import com.ann_ecommerce.backend.model.Product;
import com.ann_ecommerce.backend.repository.ProductRepository;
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