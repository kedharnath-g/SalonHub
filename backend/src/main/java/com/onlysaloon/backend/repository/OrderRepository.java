package com.onlysaloon.backend.repository;

import com.onlysaloon.backend.entity.CustomerOrder;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrderRepository
        extends JpaRepository<CustomerOrder, Long> {

}