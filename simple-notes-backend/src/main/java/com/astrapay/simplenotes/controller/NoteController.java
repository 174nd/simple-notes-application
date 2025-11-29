package com.astrapay.simplenotes.controller;

import com.astrapay.simplenotes.dto.NoteRequestDto;
import com.astrapay.simplenotes.dto.NoteResponseDto;
import com.astrapay.simplenotes.service.NoteService;
import javax.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/notes")
@CrossOrigin(origins = "http://localhost:4200")
@RequiredArgsConstructor
public class NoteController {

    private final NoteService noteService;

    @GetMapping
    public List<NoteResponseDto> getNotes() {
        return noteService.getAll();
    }

    @GetMapping("/{id}")
    public NoteResponseDto getNote(@PathVariable Long id) {
        return noteService.getById(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public NoteResponseDto createNote(@Valid @RequestBody NoteRequestDto request) {
        return noteService.create(request);
    }

    @PutMapping("/{id}")
    public NoteResponseDto updateNote(
            @PathVariable Long id,
            @Valid @RequestBody NoteRequestDto request
    ) {
        return noteService.update(id, request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteNote(@PathVariable Long id) {
        noteService.delete(id);
    }
}
