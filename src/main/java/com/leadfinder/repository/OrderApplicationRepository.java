package com.leadfinder.repository;

import com.leadfinder.entity.OrderApplication;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface OrderApplicationRepository extends JpaRepository<OrderApplication, Long> {
    List<OrderApplication> findByOrderId(Long orderId);
    List<OrderApplication> findByUserId(Long userId);
    boolean existsByOrderIdAndUserId(Long orderId, Long userId);
}

