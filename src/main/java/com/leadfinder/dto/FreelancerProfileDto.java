package com.leadfinder.dto;
import lombok.Data;
import java.util.List;
@Data
public class FreelancerProfileDto {
    private Long id;
    private String displayName;
    private String bio;
    private ProfessionDto profession;
    private List<TagDto> tags;
}

