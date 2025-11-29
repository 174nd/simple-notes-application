package com.astrapay.simplenotes.service;

import com.astrapay.simplenotes.dto.NoteRequestDto;
import com.astrapay.simplenotes.dto.NoteResponseDto;
import com.astrapay.simplenotes.entity.Note;
import com.astrapay.simplenotes.exception.NoteNotFoundException;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

@Service
public class NoteService {

    private final ConcurrentHashMap<Long, Note> storage = new ConcurrentHashMap<>();
    private final AtomicLong idGenerator = new AtomicLong(0L);

    public List<NoteResponseDto> getAll() {
        return storage.values().stream()
                .sorted((a, b) -> b.getCreatedAt().compareTo(a.getCreatedAt()))
                .map(this::toResponseDto)
                .toList();
    }

    public NoteResponseDto getById(Long id) {
        Note note = storage.get(id);
        if (note == null) {
            throw new NoteNotFoundException(id);
        }
        return toResponseDto(note);
    }

    public NoteResponseDto create(NoteRequestDto request) {
        LocalDateTime now = LocalDateTime.now();
        Long id = idGenerator.incrementAndGet();

        Note note = Note.builder()
                .id(id)
                .title(request.getTitle())
                .content(request.getContent())
                .createdAt(now)
                .updatedAt(now)
                .build();

        storage.put(id, note);
        return toResponseDto(note);
    }

    public NoteResponseDto update(Long id, NoteRequestDto request) {
        Note existing = storage.get(id);
        if (existing == null) {
            throw new NoteNotFoundException(id);
        }

        existing.setTitle(request.getTitle());
        existing.setContent(request.getContent());
        existing.setUpdatedAt(LocalDateTime.now());

        storage.put(id, existing); // opsional, tapi eksplisit
        return toResponseDto(existing);
    }

    public void delete(Long id) {
        Note removed = storage.remove(id);
        if (removed == null) {
            throw new NoteNotFoundException(id);
        }
    }

    private NoteResponseDto toResponseDto(Note note) {
        return NoteResponseDto.builder()
                .id(note.getId())
                .title(note.getTitle())
                .content(note.getContent())
                .createdAt(note.getCreatedAt())
                .updatedAt(note.getUpdatedAt())
                .build();
    }
}
