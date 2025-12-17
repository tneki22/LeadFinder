package com.leadfinder.dto;

import lombok.Data;

import java.time.LocalDateTime;

@Data
public class ApplicationDto {
    private Long id;
    private Long orderId;
    private String orderTitle;
    private Long userId;
    private String userEmail;
    private String freelancerName;
    private String freelancerProfession;
    private String message;
    private LocalDateTime createdAt;
}

