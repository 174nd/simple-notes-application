import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Note } from '../../domain/models/note.model';
import { NoteRepositoryPort } from '../../domain/ports/note-repository.port';
import { AppConfigService } from '../../../../core/config/app-config.service';

@Injectable()
export class NoteHttpService implements NoteRepositoryPort {
  private http = inject(HttpClient);
  private config = inject(AppConfigService);
  private baseUrl = `${this.config.apiBaseUrl}/notes`;

  getAll(): Observable<Note[]> {
    return this.http.get<Note[]>(this.baseUrl);
  }

  getById(id: string): Observable<Note> {
    return this.http.get<Note>(`${this.baseUrl}/${id}`);
  }

  create(payload: { title: string; content: string }): Observable<Note> {
    return this.http.post<Note>(this.baseUrl, payload);
  }

  update(id: string, payload: { title: string; content: string }): Observable<Note> {
    return this.http.put<Note>(`${this.baseUrl}/${id}`, payload);
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
