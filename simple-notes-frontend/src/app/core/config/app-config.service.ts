import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment.development';

@Injectable({ providedIn: 'root' })
export class AppConfigService {
  readonly apiBaseUrl = environment.apiBaseUrl;
  readonly production = environment.production;
}
