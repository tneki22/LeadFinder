package com.leadfinder.service;

import com.leadfinder.dto.TagDto;
import com.leadfinder.entity.Profession;
import com.leadfinder.repository.ProfessionRepository;
import com.leadfinder.repository.TagRepository;
import com.leadfinder.util.DtoMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TagService {
    private final TagRepository repository;
    private final ProfessionRepository professionRepository;
    private final DtoMapper mapper;

    public List<TagDto> getAll() {
        return repository.findAll().stream().map(mapper::toDto).collect(Collectors.toList());
    }
    
    @Transactional(readOnly = true)
    public List<TagDto> getByProfession(Long professionId) {
        Profession profession = professionRepository.findById(professionId)
                .orElseThrow(() -> new RuntimeException("Profession not found"));
        return profession.getTags().stream().map(mapper::toDto).collect(Collectors.toList());
    }
}

