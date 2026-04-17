import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Message } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class MessageService {
  private api = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getMessages(matchId: number) {
    return this.http.get<Message[]>(`${this.api}/matches/${matchId}/messages`);
  }

  sendMessage(matchId: number, body: string) {
    return this.http.post<Message>(`${this.api}/matches/${matchId}/messages`, { body });
  }
}
