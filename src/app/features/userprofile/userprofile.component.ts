import { Location } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { PostsService } from '../timeline/components/posts/services/posts.service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Userinter } from '../profile/models/userinter.interface';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-userprofile',
  standalone: true,
  imports: [RouterLink, TranslatePipe],
  templateUrl: './userprofile.component.html',
  styleUrl: './userprofile.component.css',
})
export class UserprofileComponent {
  private readonly postsService = inject(PostsService);
  private readonly route = inject(ActivatedRoute);
  private readonly location = inject(Location);
  error = signal(true);
  user = signal<Userinter>({} as Userinter);

  ngOnInit() {
    this.route.paramMap.subscribe((par) => {
      this.getUserProfile(par.get('id')!);
      console.log(par.get('id'));
    });
  }

  getUserProfile(id: string) {
    this.postsService.getProfile(id).subscribe({
      next: (res) => {
        console.log(res);
        this.user.set(res.data.user);
      },
      error: (err) => {
        this.error.set(err.error.success);
      },
    });
  }
  goBack() {
    this.location.back();
  }
}
