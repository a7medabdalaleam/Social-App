import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class NoficationsService {
  private readonly httpClient = inject(HttpClient);

  getAllNofication(unread = false, limit = 10): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `/notifications?${unread}&page=1&${limit}`);
  }
  getUnreadCount(): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `/notifications/unread-count`);
  }
  readNofi(notificationId: string): Observable<any> {
    return this.httpClient.patch(environment.baseUrl + `/notifications/${notificationId}/read`, {});
  }
  readAll(): Observable<any> {
    return this.httpClient.patch(environment.baseUrl + `/notifications/read-all`, {});
  }
}
