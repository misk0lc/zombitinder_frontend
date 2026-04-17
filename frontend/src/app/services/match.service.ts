import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Match } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class MatchService {
  private api = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getMatches() {
    return this.http.get<Match[]>(`${this.api}/matches`);
  }
}
