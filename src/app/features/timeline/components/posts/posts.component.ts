import { PostsService } from './services/posts.service';
import { AfterViewInit, Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Postinter } from './models/postinter.interface';
import { initFlowbite } from 'flowbite';
import { DatePipe } from '@angular/common';
import { CommentsComponent } from '../comments/comments.component';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-posts',
  standalone: true,
  imports: [RouterLink, DatePipe, CommentsComponent, TranslatePipe],
  templateUrl: './posts.component.html',
  styleUrl: './posts.component.css',
})
export class PostsComponent implements OnInit {
  private readonly postsService = inject(PostsService);
  postAll = signal<Postinter[]>([]);
  userId = signal(JSON.parse(localStorage.getItem('user')!)._id);
  likedPostIds = signal<Set<string>>(new Set());
  postID = signal('');
  postMarkedId = signal('');
  isMarked = signal(false);
  ngOnInit(): void {
    this.getAllPosts();
  }
  getAllPosts() {
    this.postsService.getAllPosts().subscribe({
      next: (res) => {
        console.log('posts', res.data.posts);
        this.postAll.set(res.data.posts);
        const currentUserId = JSON.parse(localStorage.getItem('user')!)?._id as string | undefined;
        const likedIds = new Set<string>();
        for (const post of res.data.posts as Postinter[]) {
          const likedByUser = post.likes?.some((like) =>
            typeof like === 'string' ? like === currentUserId : like._id === currentUserId,
          );
          if (post.liked || likedByUser) likedIds.add(post._id);
        }
        this.likedPostIds.set(likedIds);
        this.isMarked.set(JSON.parse(localStorage.getItem('marked')!));
      },
      complete: () => {
        setTimeout(() => {
          initFlowbite();
        }, 0);
      },
    });
  }
  deletePost(id: string) {
    this.postsService.deletePost(id).subscribe({
      next: (res) => {
        console.log(res);
      },
      complete: () => {
        this.getAllPosts();
      },
    });
  }
  isPostLiked(post: Postinter): boolean {
    return post.liked === true || this.likedPostIds().has(post._id);
  }

  addLike(post: Postinter) {
    this.postsService.likePost(post.id).subscribe({
      next: (res) => {
        console.log('liked', res);
        post.liked = res.data.liked;
        if (res.data.likesCount !== undefined) post.likesCount = res.data.likesCount;
        const likedIds = new Set(this.likedPostIds());
        if (res.data.liked) likedIds.add(post._id);
        else likedIds.delete(post._id);
        this.likedPostIds.set(likedIds);
      },
    });
  }

  BookMarked(post: any) {
    this.postsService.bookMark(post._id).subscribe({
      next: (res) => {
        console.log('bookMark', res.data.bookmarked);
        post.bookmarked = res.data.bookmarked;
        this.getAllPosts();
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
      next: (res) => {
        this.closeShare();
        this.getAllPosts();
        console.log(res);
      },
    });
  }
}
