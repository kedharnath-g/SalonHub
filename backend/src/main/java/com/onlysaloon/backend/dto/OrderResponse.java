package com.onlysaloon.backend.dto;

import java.math.BigDecimal;

public record OrderResponse(

        Long orderId,
        BigDecimal totalAmount,
        String status

) {
}