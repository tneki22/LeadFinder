package com.leadfinder.entity;

import jakarta.persistence.*;
import lombok.Data;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "favorite_orders")
@IdClass(UserOrderKey.class)
public class FavoriteOrder {
    @Id
    @Column(name = "user_id")
    private Long userId;

    @Id
    @Column(name = "order_id")
    private Long orderId;

    @CreationTimestamp
    private LocalDateTime createdAt;
}

