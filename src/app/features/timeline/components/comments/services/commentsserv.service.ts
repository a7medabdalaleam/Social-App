import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class CommentsservService {
  private readonly httpClient = inject(HttpClient);

  getAllPosts(id: string): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `/posts/${id}/comments?page=1&limit=10`);
  }
  createComment(id: string, data: object): Observable<any> {
    return this.httpClient.post(environment.baseUrl + `/posts/${id}/comments`, data);
  }
}
