import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class SuggestFriendsService {
  private readonly httpClient = inject(HttpClient);

  getFriendSuggeust(number = 10): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `/users/suggestions?limit=${number}`);
  }
  addFollower(id: string): Observable<any> {
    return this.httpClient.put(environment.baseUrl + `/users/${id}/follow`, {});
  }
}
