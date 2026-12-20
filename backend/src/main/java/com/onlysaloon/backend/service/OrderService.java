package com.onlysaloon.backend.service;

import com.onlysaloon.backend.dto.OrderRequest;
import com.onlysaloon.backend.dto.OrderResponse;

import com.onlysaloon.backend.entity.CustomerOrder;
import com.onlysaloon.backend.entity.OrderItem;
import com.onlysaloon.backend.entity.Product;

import com.onlysaloon.backend.repository.OrderRepository;
import com.onlysaloon.backend.repository.OrderItemRepository;
import com.onlysaloon.backend.repository.ProductRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.HashSet;
import java.util.Set;
import com.onlysaloon.backend.entity.AppUser;
import com.onlysaloon.backend.repository.UserRepository;
import com.onlysaloon.backend.dto.OrderHistoryResponse;

import java.util.Map;
import java.util.stream.Collectors;
import java.util.Comparator;

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final OrderItemRepository orderItemRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    public OrderService(
            OrderRepository orderRepository,
            OrderItemRepository orderItemRepository,
            ProductRepository productRepository,
            UserRepository userRepository) {

        this.orderRepository = orderRepository;
        this.orderItemRepository = orderItemRepository;
        this.productRepository = productRepository;
        this.userRepository = userRepository;
    }

    @Transactional(readOnly = true)
    public List<OrderHistoryResponse> getMyOrders(String email) {

        List<CustomerOrder> orders =
                orderRepository.findByUser_EmailOrderByCreatedAtDescIdDesc(
                        email
                );

        if (orders.isEmpty()) {
            return List.of();
        }

        List<Long> orderIds = orders.stream()
                .map(CustomerOrder::getId)
                .toList();

        Map<Long, List<OrderItem>> itemsByOrder =
                orderItemRepository
                        .findByCustomerOrder_IdInOrderByIdAsc(orderIds)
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

            return new OrderHistoryResponse(
                    order.getId(),
                    order.getCreatedAt(),
                    order.getTotalAmount(),
                    order.getStatus(),
                    order.getPaymentMethod(),
                    items
            );

        }).toList();
    }

    @Transactional
    public OrderResponse placeOrder(
            OrderRequest request,
            String email) {

        validateRequest(request);

        AppUser user = userRepository.findByEmail(email)

                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.UNAUTHORIZED,
                        "User not found"
                ));

        BigDecimal total = BigDecimal.ZERO;

        List<SelectedProduct> selectedProducts = new ArrayList<>();

        Set<Long> productIds = new HashSet<>();

        // Validate all requested items

        for (OrderRequest.Item item : request.items()) {

            if (item == null ||
                    item.productId() == null ||
                    item.productId() <= 0 ||
                    item.quantity() == null ||
                    item.quantity() < 1 ||
                    item.quantity() > 99 ||
                    !productIds.add(item.productId())) {

                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "Invalid product or quantity"
                );
            }
        }

        // Process products in a consistent order

        List<OrderRequest.Item> sortedItems =
                request.items()
                        .stream()
                        .sorted(Comparator.comparing(
                                OrderRequest.Item::productId
                        ))
                        .toList();

        for (OrderRequest.Item item : sortedItems) {

            Product product = productRepository

                    .findByIdForUpdate(item.productId())

                    .orElseThrow(() -> new ResponseStatusException(
                            HttpStatus.BAD_REQUEST,
                            "Product not found"
                    ));

            // Check available inventory

            if (product.getStockQuantity() < item.quantity()) {

                throw new ResponseStatusException(
                        HttpStatus.CONFLICT,
                        "Insufficient stock for " + product.getName()
                );
            }

            // Deduct purchased quantity

            product.setStockQuantity(
                    product.getStockQuantity() - item.quantity()
            );

            // Calculate the price

            BigDecimal itemTotal = product.getPrice()
                    .multiply(BigDecimal.valueOf(item.quantity()));

            total = total.add(itemTotal);

            selectedProducts.add(
                    new SelectedProduct(product, item.quantity())
            );
        }

        CustomerOrder order = new CustomerOrder(
                request.fullName(),
                request.mobileNumber(),
                request.address(),
                request.city(),
                request.state(),
                request.pinCode(),
                total
        );

        order.setUser(user);

        CustomerOrder savedOrder = orderRepository.save(order);

        List<OrderItem> orderItems = new ArrayList<>();

        for (SelectedProduct selected : selectedProducts) {

            Product product = selected.product();

            OrderItem orderItem = new OrderItem(
                    savedOrder,
                    product.getId(),
                    product.getName(),
                    selected.quantity(),
                    product.getPrice()
            );

            orderItems.add(orderItem);
        }

        orderItemRepository.saveAll(orderItems);

        return new OrderResponse(
                savedOrder.getId(),
                savedOrder.getTotalAmount(),
                savedOrder.getStatus()
        );
    }

    private void validateRequest(OrderRequest request) {

        if (request == null ||
                invalidText(request.fullName(), 255) ||
                invalidText(request.address(), 1000) ||
                invalidText(request.city(), 255) ||
                invalidText(request.state(), 255) ||
                request.mobileNumber() == null ||
                !request.mobileNumber().matches("[0-9]{10}") ||
                request.pinCode() == null ||
                !request.pinCode().matches("[0-9]{6}") ||
                request.items() == null ||
                request.items().isEmpty() ||
                request.items().size() > 100) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Invalid delivery details or empty order"
            );
        }
    }

    private boolean invalidText(String value, int maxLength) {
        return value == null ||
                value.isBlank() ||
                value.length() > maxLength;
    }

    private record SelectedProduct(
            Product product,
            int quantity
    ) {
    }
}