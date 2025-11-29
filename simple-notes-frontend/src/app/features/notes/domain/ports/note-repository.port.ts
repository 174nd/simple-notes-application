import { Observable } from 'rxjs';
import { Note } from '../models/note.model';

export interface NoteRepositoryPort {
  getAll(): Observable<Note[]>;
  getById(id: string): Observable<Note>;
  create(payload: { title: string; content: string }): Observable<Note>;
  update(id: string, payload: { title: string; content: string }): Observable<Note>;
  delete(id: string): Observable<void>;
}
