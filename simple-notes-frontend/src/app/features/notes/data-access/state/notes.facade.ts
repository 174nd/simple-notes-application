import { Injectable, inject } from '@angular/core';
import { BehaviorSubject, tap } from 'rxjs';
import { Note } from '../../domain/models/note.model';
import { NOTE_REPOSITORY } from '../../domain/ports/note-repository.token';
import { NoteRepositoryPort } from '../../domain/ports/note-repository.port';

@Injectable()
export class NotesFacade {
  private repo = inject<NoteRepositoryPort>(NOTE_REPOSITORY);

  private readonly _notes$ = new BehaviorSubject<Note[]>([]);
  readonly notes$ = this._notes$.asObservable();

  private readonly _loading$ = new BehaviorSubject<boolean>(false);
  readonly loading$ = this._loading$.asObservable();

  totalNotes() {
    return this._notes$.value.length;
  }

  loadAll() {
    this._loading$.next(true);
    return this.repo.getAll().pipe(
      tap({
        next: (notes) => {
          this._notes$.next(notes);
          this._loading$.next(false);
        },
        error: () => {
          this._loading$.next(false);
        },
      })
    );
  }

  create(payload: { title: string; content: string }) {
    this._loading$.next(true);
    return this.repo.create(payload).pipe(
      tap((newNote) => {
        this._notes$.next([newNote, ...this._notes$.value]);
        this._loading$.next(false);
      })
    );
  }

  delete(id: string) {
    this._loading$.next(true);
    return this.repo.delete(id).pipe(
      tap(() => {
        this._notes$.next(this._notes$.value.filter((n) => n.id !== id));
        this._loading$.next(false);
      })
    );
  }
}
