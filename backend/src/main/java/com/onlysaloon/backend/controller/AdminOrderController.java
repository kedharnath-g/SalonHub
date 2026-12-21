package com.onlysaloon.backend.controller;

import com.onlysaloon.backend.dto.AdminOrderResponse;
import com.onlysaloon.backend.dto.OrderResponse;
import com.onlysaloon.backend.dto.OrderStatusRequest;
import com.onlysaloon.backend.service.AdminOrderService;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/orders")
public class AdminOrderController {

    private final AdminOrderService adminOrderService;

    public AdminOrderController(
            AdminOrderService adminOrderService) {

        this.adminOrderService = adminOrderService;
    }

    @GetMapping
    public List<AdminOrderResponse> getAllOrders() {

        return adminOrderService.getAllOrders();
    }

    @PatchMapping("/{id}/status")
    public OrderResponse updateStatus(

            @PathVariable("id") Long id,

            @RequestBody OrderStatusRequest request) {

        return adminOrderService.updateStatus(
                id,
                request
        );
    }
}