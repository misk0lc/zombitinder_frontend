export interface User {
  id: number;
  name: string;
  email: string;
  profile?: Profile;
}

export interface Profile {
  id: number;
  user_id: number;
  type: 'zombie' | 'survivor';
  nickname: string;
  bio: string | null;
  image_url: string | null;
  age: number | null;
  status: 'undead' | 'alive' | 'dead';
  user?: User;
}

export interface Swipe {
  id: number;
  swiper_id: number;
  swiped_id: number;
  direction: 'like' | 'dislike';
}

export interface SwipeResponse {
  swipe: Swipe;
  matched: boolean;
}

export interface Match {
  match_id: number;
  matched_at: string;
  other_user: User;
}

export interface Message {
  id: number;
  match_id: number;
  sender_id: number;
  body: string;
  created_at: string;
  sender: { id: number; name: string };
}

export interface EventItem {
  id: number;
  match_id: number;
  type: string;
  description: string;
  created_at: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}
