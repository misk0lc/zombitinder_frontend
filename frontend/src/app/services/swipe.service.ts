import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { SwipeResponse } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class SwipeService {
  private api = environment.apiUrl;

  constructor(private http: HttpClient) {}

  swipe(swipedId: number, direction: 'like' | 'dislike') {
    return this.http.post<SwipeResponse>(`${this.api}/swipes`, {
      swiped_id: swipedId,
      direction
    });
  }
}
