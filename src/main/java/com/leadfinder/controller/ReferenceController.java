package com.leadfinder.controller;

import com.leadfinder.dto.ProfessionDto;
import com.leadfinder.dto.TagDto;
import com.leadfinder.service.ProfessionService;
import com.leadfinder.service.TagService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequiredArgsConstructor
public class ReferenceController {

    private final ProfessionService professionService;
    private final TagService tagService;

    @GetMapping("/professions")
    public ResponseEntity<List<ProfessionDto>> getProfessions() {
        return ResponseEntity.ok(professionService.getAll());
    }

    @GetMapping("/professions/{id}/tags")
    public ResponseEntity<List<TagDto>> getTagsByProfession(@PathVariable Long id) {
        return ResponseEntity.ok(tagService.getByProfession(id));
    }
}

