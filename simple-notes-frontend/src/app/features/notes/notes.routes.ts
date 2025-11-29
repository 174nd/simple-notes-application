import { Routes } from '@angular/router';
import { NotesListPage } from './pages/notes-list-page/notes-list.page';
import { NOTES_PROVIDERS } from './notes.providers';

export const NOTES_ROUTES: Routes = [
  {
    path: '',
    component: NotesListPage,
    providers: [...NOTES_PROVIDERS],
  },
];
