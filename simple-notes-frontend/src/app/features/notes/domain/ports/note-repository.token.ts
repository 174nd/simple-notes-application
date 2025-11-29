import { InjectionToken } from '@angular/core';
import { NoteRepositoryPort } from './note-repository.port';

export const NOTE_REPOSITORY = new InjectionToken<NoteRepositoryPort>('NOTE_REPOSITORY');
