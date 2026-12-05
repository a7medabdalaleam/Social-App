import { Component, inject, input, OnInit, signal } from '@angular/core';
import { CommentsservService } from './services/commentsserv.service';
import { Commentinter } from './models/commentinter.interface';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-comments',
  standalone: true,
  imports: [ReactiveFormsModule, TranslatePipe],
  templateUrl: './comments.component.html',
  styleUrl: './comments.component.css',
})
export class CommentsComponent implements OnInit {
  postId = input.required<string>();
  private readonly commentsservService = inject(CommentsservService);
  name = signal(JSON.parse(localStorage.getItem('user')!).name);
  photo = signal(JSON.parse(localStorage.getItem('user')!).photo);
  content = new FormControl('');
  imgsrc = signal('');
  fileImg = signal<File | null>(null);
  allComments = signal<Commentinter[]>([]);
  ngOnInit(): void {
    this.getAllComments(this.postId());
  }

  getAllComments(id: string) {
    this.commentsservService.getAllPosts(id).subscribe({
      next: (res) => {
        console.log('comments ', res.data.comments);
        this.allComments.set(res.data.comments);
      },
    });
  }

  getImageScr(e: Event) {
    let input = e.target as HTMLInputElement;
    if (input.files) {
      this.imgsrc.set(URL.createObjectURL(input.files[0]));
      this.fileImg.set(input.files[0]);
    }
  }
  removeImage() {
    this.imgsrc.set('');
  }
  sendData(e: SubmitEvent, eleFomr: HTMLFormElement) {
    e.preventDefault();
    let input = e.target as HTMLInputElement;
    let formDate = new FormData();
    if (this.content.value) {
      formDate.append('content', this.content.value);
    }
    if (this.fileImg()) {
      formDate.append('image', this.fileImg()!);
    }
    this.commentsservService.createComment(this.postId(), formDate).subscribe({
      next: (res) => {
        console.log(res);
      },
      complete: () => {
        this.getAllComments(this.postId());
        eleFomr.reset();
        this.imgsrc.set('');
      },
    });
  }
}
