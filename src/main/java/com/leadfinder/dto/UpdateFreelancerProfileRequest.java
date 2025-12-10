package com.leadfinder.dto;
import lombok.Data;
import java.util.List;
@Data
public class UpdateFreelancerProfileRequest {
    private String displayName;
    private String bio;
    private Long professionId;
    private List<Long> tagIds;
}

