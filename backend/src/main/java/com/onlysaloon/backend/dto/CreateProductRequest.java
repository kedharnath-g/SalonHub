package com.onlysaloon.backend.dto;

import java.math.BigDecimal;

public record CreateProductRequest(

        String name,
        String category,
        BigDecimal price,
        Integer stockQuantity,
        String image,
        String description

) {
}