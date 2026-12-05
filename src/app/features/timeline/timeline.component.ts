import { PostsService } from './components/posts/services/posts.service';
import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink, RouterOutlet, RouterLinkActive } from '@angular/router';
import { SuggestFriendsService } from './services/suggest-friends.service';
import { Suggestions } from './models/suggestions.interface';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SearchPipe } from '../../shared/pipes/search.pipe';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-timeline',
  imports: [
    RouterOutlet,
    RouterLink,
    FormsModule,
    SearchPipe,
    RouterLinkActive,
    ReactiveFormsModule,
    TranslatePipe,
  ],
  templateUrl: './timeline.component.html',
  styleUrl: './timeline.component.css',
})
export class TimelineComponent implements OnInit {
  private readonly suggestFriendsService = inject(SuggestFriendsService);
  private readonly postsService = inject(PostsService);
  imgsrc = signal('');
  image = signal(JSON.parse(localStorage.getItem('user')!).photo);
  name = signal(JSON.parse(localStorage.getItem('user')!).name);
  file = signal<File | null>(null);
  privacy = new FormControl('');
  content = new FormControl('');
  suggestions = signal<Suggestions[]>([]);
  searchText = signal('');
  numberIncrease = signal(10);

  ngOnInit(): void {
    this.getSuggests();
  }
  addFriend() {
    this.numberIncrease.update((val) => val + 3);
    this.getSuggests(this.numberIncrease());
  }
  getSuggests(number = 10) {
    this.suggestFriendsService.getFriendSuggeust(number).subscribe({
      next: (res) => {
        console.log(res.data.suggestions);
        this.suggestions.set(res.data.suggestions);
      },
    });
  }

  addFollower(Id: string) {
    this.suggestFriendsService.addFollower(Id).subscribe({
      next: (res) => {
        console.log(res);
      },
      complete: () => {
        this.getSuggests();
      },
    });
  }

  item = signal(1);
  chooseprivacyt(value: string) {
    if (value === 'public') {
      this.item.set(1);
    } else if (value === 'following') {
      this.item.set(2);
    } else {
      this.item.set(3);
    }
  }

  removeImage() {
    this.imgsrc.set('');
  }

  showImage(e: Event) {
    const input = e.target as HTMLInputElement;

    if (input.files) {
      this.imgsrc.set(URL.createObjectURL(input.files[0]));
      this.file.set(input.files[0]);
    }
  }

  sendPost(e: SubmitEvent, eleform: HTMLFormElement) {
    e.preventDefault();

    const formDate = new FormData();
    if (this.content.value) {
      formDate.append('body', this.content.value);
    }
    if (this.privacy.value) {
      formDate.append('privacy', this.privacy.value);
    }
    if (this.file()) {
      formDate.append('image', this.file()!);
    }
    this.createPost(formDate);
    eleform.reset();
    this.imgsrc.set('');
    this.item.set(1);
  }
  createPost(data: object) {
    this.postsService.createPost(data).subscribe({
      next: (res) => {
        console.log('postCreate', res);
      },
      complete: () => {},
    });
  }
}
