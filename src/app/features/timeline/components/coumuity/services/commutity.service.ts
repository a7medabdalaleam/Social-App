import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class CommutityService {
  private readonly httpClient = inject(HttpClient);

  getHomeFeed(): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `/posts/feed?only=following&limit=10`);
  }
}
