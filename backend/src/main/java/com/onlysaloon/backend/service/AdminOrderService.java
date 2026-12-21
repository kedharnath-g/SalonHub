package com.onlysaloon.backend.service;

import com.onlysaloon.backend.dto.AdminOrderResponse;
import com.onlysaloon.backend.dto.OrderHistoryResponse;
import com.onlysaloon.backend.dto.OrderResponse;
import com.onlysaloon.backend.dto.OrderStatusRequest;

import com.onlysaloon.backend.entity.CustomerOrder;
import com.onlysaloon.backend.entity.OrderItem;

import com.onlysaloon.backend.repository.OrderRepository;
import com.onlysaloon.backend.repository.OrderItemRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

@Service
public class AdminOrderService {

    private final OrderRepository orderRepository;

    private final OrderItemRepository orderItemRepository;

    public AdminOrderService(
            OrderRepository orderRepository,
            OrderItemRepository orderItemRepository) {

        this.orderRepository = orderRepository;
        this.orderItemRepository = orderItemRepository;
    }

    @Transactional(readOnly = true)
    public List<AdminOrderResponse> getAllOrders() {

        List<CustomerOrder> orders =
                orderRepository.findAll(
                        Sort.by(
                                Sort.Direction.DESC,
                                "createdAt",
                                "id"
                        )
                );

        if (orders.isEmpty()) {
            return List.of();
        }

        List<Long> orderIds = orders.stream()
                .map(CustomerOrder::getId)
                .toList();

        Map<Long, List<OrderItem>> itemsByOrder =
                orderItemRepository
                        .findByCustomerOrder_IdInOrderByIdAsc(
                                orderIds
                        )
                        .stream()
                        .collect(Collectors.groupingBy(
                                item -> item.getCustomerOrder().getId()
                        ));

        return orders.stream().map(order -> {

            List<OrderHistoryResponse.Item> items =
                    itemsByOrder
                            .getOrDefault(order.getId(), List.of())
                            .stream()
                            .map(item -> new OrderHistoryResponse.Item(
                                    item.getProductId(),
                                    item.getProductName(),
                                    item.getQuantity(),
                                    item.getUnitPrice()
                            ))
                            .toList();

            return new AdminOrderResponse(
                    order.getId(),
                    order.getFullName(),
                    order.getCity(),
                    order.getState(),
                    order.getTotalAmount(),
                    order.getStatus(),
                    order.getPaymentMethod(),
                    order.getCreatedAt(),
                    items
            );

        }).toList();
    }

    @Transactional
    public OrderResponse updateStatus(
            Long id,
            OrderStatusRequest request) {

        Set<String> allowedStatuses = Set.of(
                "PLACED",
                "PROCESSING",
                "SHIPPED",
                "DELIVERED"
        );

        if (request == null ||
                request.status() == null ||
                !allowedStatuses.contains(request.status())) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Invalid order status"
            );
        }

        CustomerOrder order = orderRepository

                .findByIdForUpdate(id)

                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Order not found"
                        ));

        String newStatus = request.status();

        String currentStatus = order.getStatus();

        if (!newStatus.equals(currentStatus)) {

            String nextStatus = switch (currentStatus) {

                case "PLACED" -> "PROCESSING";

                case "PROCESSING" -> "SHIPPED";

                case "SHIPPED" -> "DELIVERED";

                default -> null;
            };

            if (!newStatus.equals(nextStatus)) {

                throw new ResponseStatusException(
                        HttpStatus.CONFLICT,
                        "Invalid status transition"
                );
            }

            order.setStatus(newStatus);

            orderRepository.save(order);
        }

        return new OrderResponse(
                order.getId(),
                order.getTotalAmount(),
                order.getStatus()
        );
    }
}