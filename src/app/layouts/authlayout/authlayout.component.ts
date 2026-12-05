import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { ThemeService } from '../../core/services/theme.service';
import { TranslatePipe } from '@ngx-translate/core';
import { BtnLangComponent } from '../../shared/ui/btn-lang/btn-lang.component';

@Component({
  selector: 'app-authlayout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, TranslatePipe, BtnLangComponent],
  templateUrl: './authlayout.component.html',
  styleUrl: './authlayout.component.css',
})
export class AuthlayoutComponent {
  private readonly theme = inject(ThemeService);

  get isDark(): boolean {
    return this.theme.isDark();
  }

  toggleTheme(): void {
    this.theme.toggle();
  }
}
