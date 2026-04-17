import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required]
  });
  loading = false;
  error = '';

  onSubmit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.loading = true;
    this.error = '';
    this.authService.login(this.form.value as any).subscribe({
      next: () => {
        this.authService.me().subscribe({
          next: (user) => {
            if (user.profile) { this.router.navigate(['/swipe']); }
            else { this.router.navigate(['/profile']); }
          },
          error: () => this.router.navigate(['/profile'])
        });
      },
      error: (err) => {
        this.loading = false;
        this.error = err.error?.message || 'Hibas bejelentkezesi adatok!';
      }
    });
  }
}
