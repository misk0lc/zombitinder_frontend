import { Component, OnInit, signal, inject, HostBinding } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { ProfileService } from './services/profile.service';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent],
  template: `
    @if (isDead()) {
      <div class="dead-banner">
        ☠️ Te halott vagy — a többiek nem látnak a keresőben, és nem lehet veled matchelni.
      </div>
    }
    <app-navbar />
    <router-outlet />
  `,
  styles: [`
    :host {
      display: block;
      min-height: 100vh;
    }
    .dead-banner {
      background: rgba(30, 25, 20, 0.97);
      color: #8A8078;
      text-align: center;
      padding: 0.5rem 1rem;
      font-size: 0.85rem;
      border-bottom: 1px solid rgba(138, 128, 120, 0.3);
      letter-spacing: 0.03em;
    }
  `]
})
export class App implements OnInit {
  private profileService = inject(ProfileService);
  private authService = inject(AuthService);

  isDead = signal(false);

  ngOnInit() {
    if (this.authService.isLoggedIn()) {
      this.profileService.getMyProfile().subscribe({
        next: (p) => {
          if (p?.status === 'dead') {
            this.isDead.set(true);
            document.body.classList.add('dead-mode');
          }
        },
        error: () => {}
      });
    }
  }
}
