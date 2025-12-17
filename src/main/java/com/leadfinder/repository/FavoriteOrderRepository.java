package com.leadfinder.repository;

import com.leadfinder.entity.FavoriteOrder;
import com.leadfinder.entity.UserOrderKey;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface FavoriteOrderRepository extends JpaRepository<FavoriteOrder, UserOrderKey> {
    List<FavoriteOrder> findByUserId(Long userId);
    boolean existsByUserIdAndOrderId(Long userId, Long orderId);
    void deleteByUserIdAndOrderId(Long userId, Long orderId);
}

