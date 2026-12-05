import { Injectable, inject, signal } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

export type AppLanguage = 'en' | 'ar';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly translate = inject(TranslateService);
  readonly currentLanguage = signal<AppLanguage>('en');

  init(): void {
    const stored = localStorage.getItem('lang');
    const language: AppLanguage = stored === 'ar' || stored === 'en' ? stored : 'en';
    this.translate.addLangs(['en', 'ar']);
    this.applyLanguage(language);
  }

  switchLanguage(language: AppLanguage): void {
    this.applyLanguage(language);
  }

  getLanguage(): AppLanguage {
    return this.currentLanguage();
  }

  private applyLanguage(language: AppLanguage): void {
    this.currentLanguage.set(language);
    localStorage.setItem('lang', language);
    document.documentElement.setAttribute('lang', language);
    document.documentElement.setAttribute('dir', language === 'ar' ? 'rtl' : 'ltr');

    this.translate.use(language).subscribe({
      error: () => {
        if (language !== 'en') {
          this.translate.use('en');
        }
      },
    });
  }
}
