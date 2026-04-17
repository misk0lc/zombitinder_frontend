import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Profile } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class ProfileService {
  private api = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getMyProfile() {
    return this.http.get<Profile>(`${this.api}/profile`);
  }

  createProfile(data: { type: string; nickname: string; bio?: string; image_url?: string; age?: number }) {
    return this.http.post<Profile>(`${this.api}/profile`, data);
  }

  updateProfile(data: { nickname?: string; bio?: string; image_url?: string; age?: number }) {
    return this.http.put<Profile>(`${this.api}/profile`, data);
  }

  getProfiles() {
    return this.http.get<Profile[]>(`${this.api}/profiles`);
  }
}
