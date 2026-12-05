import { Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../../../environments/environment';
import { PostLike } from '../models/postinter.interface';

export interface LikePostResponse {
  message: string;
  data: {
    liked: boolean;
    likesCount?: number;
    post?: {
      _id: string;
      likesCount?: number;
      likes?: PostLike[];
    };
  };
}

@Injectable({
  providedIn: 'root',
})
export class PostsService {
  private readonly httpClient = inject(HttpClient);

  getAllPosts(): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `/posts`);
  }

  createPost(data: object): Observable<any> {
    return this.httpClient.post(environment.baseUrl + `/posts`, data);
  }
  getSingalPost(id: string): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `/posts/${id}`);
  }

  deletePost(id: string): Observable<any> {
    return this.httpClient.delete(environment.baseUrl + `/posts/${id}`);
  }
  likePost(id: string): Observable<LikePostResponse> {
    return this.httpClient.put<LikePostResponse>(environment.baseUrl + `/posts/${id}/like`, {});
  }

  bookMark(id: string): Observable<any> {
    return this.httpClient.put(environment.baseUrl + `/posts/${id}/bookmark`, {});
  }
  sharePost(id: string, data: object): Observable<any> {
    return this.httpClient.post(environment.baseUrl + `/posts/${id}/share`, data);
  }
  getProfile(id: string): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `/users/${id}/profile`);
  }
}
