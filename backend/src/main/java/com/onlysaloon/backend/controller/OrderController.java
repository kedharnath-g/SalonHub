package com.onlysaloon.backend.controller;

import com.onlysaloon.backend.dto.OrderRequest;
import com.onlysaloon.backend.dto.OrderResponse;
import com.onlysaloon.backend.service.OrderService;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import com.onlysaloon.backend.dto.OrderHistoryResponse;
import java.util.List;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "http://localhost:5173")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public OrderResponse placeOrder(
            @RequestBody OrderRequest request,
            Principal principal) {

        return orderService.placeOrder(
                request,
                principal.getName()
        );
    }

    @GetMapping("/my")
    public List<OrderHistoryResponse> getMyOrders(
            Principal principal) {

        return orderService.getMyOrders(
                principal.getName()
        );
    }
}