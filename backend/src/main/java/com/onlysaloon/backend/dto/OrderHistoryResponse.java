package com.onlysaloon.backend.dto;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;

public record OrderHistoryResponse(

        Long orderId,
        Instant createdAt,
        BigDecimal totalAmount,
        String status,
        String paymentMethod,
        List<Item> items

) {

    public record Item(

            Long productId,
            String productName,
            int quantity,
            BigDecimal unitPrice

    ) {
    }
}