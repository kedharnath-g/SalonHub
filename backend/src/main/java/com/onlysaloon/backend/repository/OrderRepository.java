package com.onlysaloon.backend.repository;

import com.onlysaloon.backend.entity.CustomerOrder;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface OrderRepository
        extends JpaRepository<CustomerOrder, Long> {

    List<CustomerOrder> findByUser_EmailOrderByCreatedAtDescIdDesc(
            String email
    );
}