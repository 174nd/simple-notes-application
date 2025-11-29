import { Provider } from '@angular/core';
import { NOTE_REPOSITORY } from './domain/ports/note-repository.token';
import { NoteHttpService } from './data-access/api/note-http.service';
import { NotesFacade } from './data-access/state/notes.facade';

export const NOTES_PROVIDERS: Provider[] = [
  NotesFacade,
  {
    provide: NOTE_REPOSITORY,
    useClass: NoteHttpService,
  },
];
