package com.astrapay.simplenotes.dto;

import javax.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class NoteRequestDto {

    @NotBlank(message = "note.title.mandatory")
    private String title;

    @NotBlank(message = "note.content.mandatory")
    private String content;
}
