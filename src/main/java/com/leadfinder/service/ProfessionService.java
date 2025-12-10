package com.leadfinder.service;

import com.leadfinder.dto.ProfessionDto;
import com.leadfinder.repository.ProfessionRepository;
import com.leadfinder.util.DtoMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ProfessionService {
    private final ProfessionRepository repository;
    private final DtoMapper mapper;

    public List<ProfessionDto> getAll() {
        return repository.findAll().stream().map(mapper::toDto).collect(Collectors.toList());
    }
}

