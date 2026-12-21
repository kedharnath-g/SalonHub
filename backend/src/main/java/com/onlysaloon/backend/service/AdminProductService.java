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

import com.onlysaloon.backend.dto.CreateProductRequest;
import java.util.Set;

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

    @Transactional
    public Product createProduct(CreateProductRequest request) {

        Set<String> categories = Set.of(
                "Trimmers",
                "Razors",
                "Scissors",
                "Combs",
                "Styling",
                "Hair Care"
        );

        if (request == null ||

                request.name() == null ||
                request.name().isBlank() ||
                request.name().length() > 255 ||

                request.category() == null ||
                !categories.contains(request.category()) ||

                request.price() == null ||
                request.price().compareTo(BigDecimal.ZERO) <= 0 ||
                request.price().compareTo(
                        new BigDecimal("99999999.99")
                ) > 0 ||
                request.price().stripTrailingZeros().scale() > 2 ||

                request.stockQuantity() == null ||
                request.stockQuantity() < 0 ||
                request.stockQuantity() > 1000000 ||

                request.image() == null ||
                request.image().length() > 255 ||
                !request.image().matches(
                        "(?i)^/products/[a-z0-9_-]+\\.(jpg|jpeg|png|webp)$"
                ) ||

                request.description() == null ||
                request.description().isBlank() ||
                request.description().length() > 1000) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Invalid product details"
            );
        }

        Product product = new Product();

        product.setName(request.name().trim());

        product.setCategory(request.category());

        product.setPrice(request.price());

        product.setStockQuantity(request.stockQuantity());

        product.setImage(request.image());

        product.setDescription(request.description().trim());

        product.setRating(0.0);

        return productRepository.save(product);
    }
}