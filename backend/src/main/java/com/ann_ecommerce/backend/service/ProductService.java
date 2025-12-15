package com.ann_ecommerce.backend.service;

import com.ann_ecommerce.backend.model.Product;
import java.util.List;

public interface ProductService {

    Product create(Product product);

    Product update(String id, Product product);

    void delete(String id);

    Product findById(String id);

    List<Product> findAll();
}