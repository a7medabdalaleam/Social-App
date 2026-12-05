import { Component, inject, OnInit, signal, Input } from '@angular/core';
import { UserProfileService } from './services/user-profile.service';
import { Userinter } from './models/userinter.interface';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-profile',
  imports: [TranslatePipe],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css',
})
export class ProfileComponent implements OnInit {
  private readonly userProfileService = inject(UserProfileService);
  photo = signal(JSON.parse(localStorage.getItem('user')!).photo);
  name = signal(JSON.parse(localStorage.getItem('user')!).name);
  username = signal(JSON.parse(localStorage.getItem('user')!).username);
  email = signal(JSON.parse(localStorage.getItem('user')!).email);
  cover = signal('');
  userInfo = signal<Userinter>({} as Userinter);
  getPhoto(e: Event) {
    let input = e.target as HTMLInputElement;
    if (input.files) {
      console.log(input.files[0]);
      let formData = new FormData();
      formData.append('photo', input.files[0]);
      this.userProfileService.updateUserPhoto(formData).subscribe({
        next: (res) => {
          this.photo.set(res.data.photo);
          const stored = localStorage.getItem('user');
          const user = stored ? JSON.parse(stored) : {};
          user.photo = this.photo();
          localStorage.setItem('user', JSON.stringify(user));
          this.getUserData();
        },
      });
    }
  }

  ngOnInit(): void {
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
}
