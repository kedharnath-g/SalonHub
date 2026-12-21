package com.onlysaloon.backend.dto;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;

public record AdminOrderResponse(

        Long orderId,
        String customerName,
        String city,
        String state,
        BigDecimal totalAmount,
        String status,
        String paymentMethod,
        Instant createdAt,
        List<OrderHistoryResponse.Item> items

) {
}