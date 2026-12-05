import { AfterViewInit, Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ThemeService } from '../../../../core/services/theme.service';
import { AuthService } from '../../../../core/auth/services/auth.service';
import { UserProfileService } from '../../../../features/profile/services/user-profile.service';
import { Userinter } from '../../../../features/profile/models/userinter.interface';
import { TranslatePipe } from '@ngx-translate/core';
import { BtnLangComponent } from '../../../../shared/ui/btn-lang/btn-lang.component';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, TranslatePipe, BtnLangComponent],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent implements AfterViewInit {
  readonly theme = inject(ThemeService);
  readonly authService = inject(AuthService);

  private readonly userProfileService = inject(UserProfileService);
  userInfo = signal<Userinter>({} as Userinter);

  ngAfterViewInit(): void {
    this.getUserData();
  }

  getUserData() {
    this.userProfileService.getMyProfile().subscribe({
      next: (res) => {
        console.log(res);
        this.userInfo.set(res.data.user);
      },
    });
  }

  readonly menuOpen = signal(false);
  readonly userOpen = signal(false);

  toggleTheme(): void {
    this.theme.toggle();
  }

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
    this.userOpen.set(false);
  }

  toggleUser(): void {
    this.userOpen.update((open) => !open);
  }

  closeMenus(): void {
    this.menuOpen.set(false);
    this.userOpen.set(false);
  }

  logOUt() {
    this.authService.logOut();
  }
}
