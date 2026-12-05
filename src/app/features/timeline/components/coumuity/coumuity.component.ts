import { PostsService } from './../posts/services/posts.service';
import { Component, inject, OnInit, signal } from '@angular/core';
import { CommutityService } from './services/commutity.service';
import { Postinter } from '../posts/models/postinter.interface';
import { DatePipe } from '@angular/common';
import { initFlowbite } from 'flowbite';
import { RouterLink } from '@angular/router';
import { ExpandModuleComponent } from '../../../../shared/ui/expand-module/expand-module.component';
import { CommentsComponent } from '../comments/comments.component';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-coumuity',
  standalone: true,
  imports: [DatePipe, RouterLink, CommentsComponent, TranslatePipe],
  templateUrl: './coumuity.component.html',
  styleUrl: './coumuity.component.css',
})
export class CoumuityComponent implements OnInit {
  private readonly commutityService = inject(CommutityService);
  private readonly postsService = inject(PostsService);
  userId = signal(JSON.parse(localStorage.getItem('user')!)._id);
  postID = signal('');
  liked = signal(false);
  postAll = signal<Postinter[]>([]);
  likedPostIds = signal<Set<string>>(new Set());
  ngOnInit(): void {
    this.getHomeFeed();
  }

  getHomeFeed() {
    this.commutityService.getHomeFeed().subscribe({
      next: (res) => {
        console.log(res);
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
        this.getHomeFeed();
      },
    });
  }
  isPostLiked(post: Postinter): boolean {
    return post.liked === true || this.likedPostIds().has(post._id);
  }

  addLike(post: Postinter) {
    this.postsService.likePost(post._id).subscribe({
      next: (res) => {
        post.liked = res.data.liked;
        if (res.data.likesCount !== undefined) post.likesCount = res.data.likesCount;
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
      next: (res) => {
        this.closeShare();
        this.getHomeFeed();
        console.log(res);
      },
    });
  }
}
