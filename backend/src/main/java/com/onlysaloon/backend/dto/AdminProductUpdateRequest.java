package com.onlysaloon.backend.dto;

import java.math.BigDecimal;

public record AdminProductUpdateRequest(

        BigDecimal price,
        Integer stockAdjustment

) {
}