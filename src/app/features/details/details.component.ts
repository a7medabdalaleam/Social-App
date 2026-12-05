import { PostsService } from './../timeline/components/posts/services/posts.service';
import { DatePipe, Location } from '@angular/common';
import { Component, inject, OnInit, signal, ɵNG_INJ_DEF } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Postinter } from '../timeline/components/posts/models/postinter.interface';
import { CommentsComponent } from '../timeline/components/comments/comments.component';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-details',
  imports: [RouterLink, DatePipe, CommentsComponent, TranslatePipe],
  templateUrl: './details.component.html',
  styleUrl: './details.component.css',
})
export class DetailsComponent implements OnInit {
  private readonly location = inject(Location);
  private readonly postsService = inject(PostsService);
  private readonly activatedRoute = inject(ActivatedRoute);
  post = signal<Postinter>({} as Postinter);
  goBack(): void {
    this.location.back();
  }
  likedPostIds = signal<Set<string>>(new Set());
  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe((par) => {
      par.get('id');
      this.getSigalPost(par.get('id')!);
    });
  }

  getSigalPost(id: string) {
    this.postsService.getSingalPost(id).subscribe({
      next: (res) => {
        console.log('datials Post ', res.data.post);
        const post = res.data.post as Postinter;
        this.post.set(post);
        const currentUserId = JSON.parse(localStorage.getItem('user')!)?._id as string | undefined;
        const likedByUser = post.likes?.some((like) =>
          typeof like === 'string' ? like === currentUserId : like._id === currentUserId,
        );
        this.likedPostIds.set(post.liked || likedByUser ? new Set([post._id]) : new Set());
      },
    });
  }

  isPostLiked(): boolean {
    return this.post().liked === true || this.likedPostIds().has(this.post()._id);
  }

  addLike(post: Postinter) {
    this.postsService.likePost(post.id).subscribe({
      next: (res) => {
        post.liked = res.data.liked;
        if (res.data.likesCount !== undefined) post.likesCount = res.data.likesCount;
        this.post.set(post);
        const likedIds = new Set(this.likedPostIds());
        if (res.data.liked) likedIds.add(post._id);
        else likedIds.delete(post._id);
        this.likedPostIds.set(likedIds);
      },
    });
  }

  sharingPost = signal<any | null>(null);

  openShare(post: any) {
    this.sharingPost.set(post);
  }

  closeShare() {
    this.sharingPost.set(null);
  }

  shareNow(text: string) {
    const post = this.sharingPost();
    if (!post) return;

    this.postsService.sharePost(post._id, { body: text }).subscribe({
      next: () => {
        this.closeShare();

        console.log(post()._id);
      },
      complete: () => {
        this.getSigalPost(post()._id);
      },
    });
  }
}
