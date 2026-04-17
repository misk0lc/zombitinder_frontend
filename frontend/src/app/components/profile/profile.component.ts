import { Component, inject, OnInit, signal } from "@angular/core";
import { ReactiveFormsModule, FormBuilder, Validators } from "@angular/forms";
import { Router } from "@angular/router";
import { ProfileService } from "../../services/profile.service";
import { AuthService } from "../../services/auth.service";
import { Profile } from "../../models/user.model";

@Component({
  selector: "app-profile",
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: "./profile.component.html",
  styleUrl: "./profile.component.scss"
})
export class ProfileComponent implements OnInit {
  private fb = inject(FormBuilder);
  private profileService = inject(ProfileService);
  private authService = inject(AuthService);
  private router = inject(Router);
  profile = signal<Profile | null>(null);
  hasProfile = signal(false);
  loading = signal(true);
  saving = signal(false);
  error = signal("");
  success = signal("");
  createForm = this.fb.group({ type: ["zombie", Validators.required], nickname: ["", Validators.required], bio: [""], image_url: [""], age: [null as number | null] });
  editForm = this.fb.group({ nickname: ["", Validators.required], bio: [""], image_url: [""], age: [null as number | null] });
  ngOnInit() {
    this.profileService.getMyProfile().subscribe({
      next: (p) => { this.profile.set(p); this.hasProfile.set(true); this.editForm.patchValue({ nickname: p.nickname, bio: p.bio || "", image_url: p.image_url || "", age: p.age }); this.loading.set(false); },
      error: () => { this.hasProfile.set(false); this.loading.set(false); }
    });
  }
  onCreate() {
    if (this.createForm.invalid) return;
    this.saving.set(true); this.error.set("");
    this.profileService.createProfile(this.createForm.value as any).subscribe({
      next: (p) => { this.profile.set(p); this.hasProfile.set(true); this.editForm.patchValue({ nickname: p.nickname, bio: p.bio || "", image_url: p.image_url || "", age: p.age }); this.saving.set(false); this.authService.me().subscribe(); this.router.navigate(["/swipe"]); },
      error: (err: any) => { this.saving.set(false); this.error.set(err.error?.message || "Hiba!"); }
    });
  }
  onUpdate() {
    if (this.editForm.invalid) return;
    this.saving.set(true); this.error.set(""); this.success.set("");
    this.profileService.updateProfile(this.editForm.value as any).subscribe({
      next: (p) => { this.profile.set(p); this.saving.set(false); this.success.set("Profil sikeresen frissitve!"); this.authService.me().subscribe(); },
      error: (err: any) => { this.saving.set(false); this.error.set(err.error?.message || "Hiba!"); }
    });
  }
}