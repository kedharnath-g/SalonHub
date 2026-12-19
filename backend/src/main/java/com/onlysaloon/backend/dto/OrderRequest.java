package com.onlysaloon.backend.dto;

import java.util.List;

public record OrderRequest(

        String fullName,
        String mobileNumber,
        String address,
        String city,
        String state,
        String pinCode,
        List<Item> items

) {

    public record Item(
            Long productId,
            Integer quantity
    ) {
    }
}