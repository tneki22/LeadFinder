package com.leadfinder.dto;

import com.leadfinder.entity.OrderStatus;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Data
public class OrderDto {
    private Long id;
    private String title;
    private String description;
    private BigDecimal budget;
    private OrderStatus status;
    private LocalDateTime createdAt;
    private LocalDateTime deadline;
    private ProfessionDto profession;
    private List<TagDto> tags;
    private Long customerId;
    private Long customerUserId;
}

