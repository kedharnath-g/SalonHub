package com.onlysaloon.backend.controller;

import com.onlysaloon.backend.dto.AdminProductUpdateRequest;
import com.onlysaloon.backend.entity.Product;
import com.onlysaloon.backend.service.AdminProductService;

import org.springframework.web.bind.annotation.*;

import java.util.List;

import com.onlysaloon.backend.dto.CreateProductRequest;
import org.springframework.http.HttpStatus;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final AdminProductService adminProductService;

    public AdminController(
            AdminProductService adminProductService) {

        this.adminProductService = adminProductService;
    }

    @GetMapping("/products")
    public List<Product> getProducts() {

        return adminProductService.getProducts();
    }

    @PatchMapping("/products/{id}")
    public Product updateProduct(
            @PathVariable("id") Long id,
            @RequestBody AdminProductUpdateRequest request) {

        return adminProductService.updateProduct(
                id,
                request
        );
    }

    @PostMapping("/products")
    @ResponseStatus(HttpStatus.CREATED)
    public Product createProduct(
            @RequestBody CreateProductRequest request) {

        return adminProductService.createProduct(request);
    }
}