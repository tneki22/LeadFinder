package com.leadfinder.dto;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
@Data
public class CreateOrderRequest {
    private Long professionId;
    private String title;
    private String description;
    private BigDecimal budget;
    private LocalDateTime deadline;
    private List<Long> tagIds;
}

