import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotesFacade } from '../../data-access/state/notes.facade';
import { NotesListComponent } from '../../ui/components/notes-list/notes-list.component';
import { NoteFormComponent } from '../../ui/components/note-form/note-form.component';
import { take } from 'rxjs';

@Component({
  standalone: true,
  selector: 'app-notes-list-page',
  imports: [CommonModule, NotesListComponent, NoteFormComponent],
  templateUrl: './notes-list.page.html',
})
export class NotesListPage implements OnInit {
  facade = inject(NotesFacade);
  submitting = false;

  ngOnInit() {
    this.facade.loadAll().pipe(take(1)).subscribe();
  }

  onCreate(payload: { title: string; content: string }) {
    this.submitting = true;
    this.facade
      .create(payload)
      .pipe(take(1))
      .subscribe({
        next: () => (this.submitting = false),
        error: () => (this.submitting = false),
      });
  }

  onDelete(id: string) {
    this.submitting = true;
    this.facade
      .delete(id)
      .pipe(take(1))
      .subscribe({
        next: () => (this.submitting = false),
        error: () => (this.submitting = false),
      });
  }
}
