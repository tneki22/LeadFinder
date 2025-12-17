package com.leadfinder.repository;

import com.leadfinder.entity.HiddenOrder;
import com.leadfinder.entity.UserOrderKey;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface HiddenOrderRepository extends JpaRepository<HiddenOrder, UserOrderKey> {
    List<HiddenOrder> findByUserId(Long userId);
    boolean existsByUserIdAndOrderId(Long userId, Long orderId);
    void deleteByUserIdAndOrderId(Long userId, Long orderId);
}

