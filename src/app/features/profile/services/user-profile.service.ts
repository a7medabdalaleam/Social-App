import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class UserProfileService {
  private readonly httpClient = inject(HttpClient);

  updateUserPhoto(data: object): Observable<any> {
    return this.httpClient.put(environment.baseUrl + `/users/upload-photo`, data);
  }

  getMyProfile(): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `/users/profile-data`);
  }
}
