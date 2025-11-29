import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Note } from '../../../domain/models/note.model';

@Component({
  standalone: true,
  selector: 'app-notes-list',
  imports: [CommonModule],
  templateUrl: './notes-list.component.html',
})
export class NotesListComponent {
  @Input() notes: Note[] = [];
  @Input() loading = false;
  @Output() delete = new EventEmitter<string>();
}
