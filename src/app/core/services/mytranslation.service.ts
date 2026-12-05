import { Injectable, inject } from '@angular/core';
import { LanguageService } from './language.service';

@Injectable({
  providedIn: 'root',
})
export class MytranslationService {
  private readonly language = inject(LanguageService);

  changeLang(): void {
    const current = this.language.getLanguage();
    this.language.switchLanguage(current);
  }
}
