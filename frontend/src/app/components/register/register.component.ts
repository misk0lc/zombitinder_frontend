import { Component, inject } from "@angular/core";
import { ReactiveFormsModule, FormBuilder, Validators } from "@angular/forms";
import { Router, RouterLink } from "@angular/router";
import { AuthService } from "../../services/auth.service";

@Component({
  selector: "app-register",
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: "./register.component.html",
  styleUrl: "./register.component.scss"
})
export class RegisterComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);
  form = this.fb.group({
    name: ["", Validators.required],
    email: ["", [Validators.required, Validators.email]],
    password: ["", [Validators.required, Validators.minLength(6)]],
    password_confirmation: ["", Validators.required]
  });
  loading = false;
  error = "";
  onSubmit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.loading = true; this.error = "";
    this.authService.register(this.form.value as any).subscribe({
      next: () => this.router.navigate(["/profile"]),
      error: (err: any) => { this.loading = false; this.error = err.error?.message || "Hiba!"; }
    });
  }
  autoRegister() {
    const rand = Math.random().toString(36).substring(2, 7);
    const data = { name: "Felhasznalo_"+rand, email: "user_"+rand+"@zombi.hu", password: "password123", password_confirmation: "password123" };
    this.loading = true; this.error = "";
    this.authService.register(data).subscribe({
      next: () => this.router.navigate(["/profile"]),
      error: (err: any) => { this.loading = false; this.error = err.error?.message || "Hiba!"; }
    });
  }
}