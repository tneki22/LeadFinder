package com.leadfinder.dto;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
@Data
public class CreateOrderRequest {
    private Long professionId;
    private String title;
    private String description;
    private BigDecimal budget;
    private LocalDate deadline; // Changed from LocalDateTime to LocalDate
    private List<Long> tagIds;
}
