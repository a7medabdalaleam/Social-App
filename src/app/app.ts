import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NgxSpinnerComponent } from 'ngx-spinner';
import { MytranslationService } from './core/services/mytranslation.service';
import { ThemeService } from './core/services/theme.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NgxSpinnerComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly mytranslationService = inject(MytranslationService);
  private readonly themeService = inject(ThemeService);

  constructor() {
    this.mytranslationService.changeLang();
    this.themeService.isDark();
  }
  protected readonly title = signal('lastApp');
}
