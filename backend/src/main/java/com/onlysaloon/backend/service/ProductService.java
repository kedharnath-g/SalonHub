package com.onlysaloon.backend.service;

import com.onlysaloon.backend.entity.Product;
import com.onlysaloon.backend.repository.ProductRepository;
import org.springframework.stereotype.Service;
import org.springframework.data.domain.Sort;

import java.util.List;
import java.util.Optional;

@Service
public class ProductService {

    private final ProductRepository productRepository;

    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    public List<Product> getAllProducts() {
        return productRepository.findAll(Sort.by("id"));
    }

    public Optional<Product> getProductById(Long id) {
        return productRepository.findById(id);
    }
}