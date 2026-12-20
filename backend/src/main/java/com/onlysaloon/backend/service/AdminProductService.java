package com.onlysaloon.backend.service;

import com.onlysaloon.backend.dto.AdminProductUpdateRequest;
import com.onlysaloon.backend.entity.Product;
import com.onlysaloon.backend.repository.ProductRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.util.List;

@Service
public class AdminProductService {

    private final ProductRepository productRepository;

    public AdminProductService(
            ProductRepository productRepository) {

        this.productRepository = productRepository;
    }

    public List<Product> getProducts() {

        return productRepository.findAll(
                Sort.by("id")
        );
    }

    @Transactional
    public Product updateProduct(
            Long id,
            AdminProductUpdateRequest request) {

        if (request == null ||
                (request.price() == null &&
                        request.stockAdjustment() == null)) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "No updates provided"
            );
        }

        Product product = productRepository

                .findByIdForUpdate(id)

                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Product not found"
                ));

        if (request.price() != null) {

            BigDecimal price = request.price();

            if (price.compareTo(BigDecimal.ZERO) <= 0 ||
                    price.compareTo(
                            new BigDecimal("99999999.99")
                    ) > 0 ||
                    price.stripTrailingZeros().scale() > 2) {

                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "Invalid product price"
                );
            }

            product.setPrice(price);
        }

        if (request.stockAdjustment() != null) {

            long newStock = (long) product.getStockQuantity()
                    + request.stockAdjustment();

            if (newStock < 0 || newStock > 1000000) {

                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "Invalid stock quantity"
                );
            }

            product.setStockQuantity((int) newStock);
        }

        return productRepository.save(product);
    }
}