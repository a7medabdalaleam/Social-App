import { Component, inject } from '@angular/core';
import { LanguageService, AppLanguage } from '../../../core/services/language.service';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-btn-lang',
  standalone: true,
  imports: [TranslatePipe],
  templateUrl: './btn-lang.component.html',
  styleUrl: './btn-lang.component.css',
})
export class BtnLangComponent {
  readonly language = inject(LanguageService);

  chooseLang(lang: AppLanguage): void {
    this.language.switchLanguage(lang);
  }
}
