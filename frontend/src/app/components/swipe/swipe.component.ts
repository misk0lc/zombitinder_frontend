import { Component, inject, OnInit, signal } from "@angular/core";
import { ProfileService } from "../../services/profile.service";
import { SwipeService } from "../../services/swipe.service";
import { Profile } from "../../models/user.model";

@Component({
  selector: "app-swipe",
  standalone: true,
  templateUrl: "./swipe.component.html",
  styleUrl: "./swipe.component.scss"
})
export class SwipeComponent implements OnInit {
  private profileService = inject(ProfileService);
  private swipeService = inject(SwipeService);
  profiles = signal<Profile[]>([]);
  currentIndex = signal(0);
  loading = signal(true);
  swiping = signal(false);
  swipeAnim = signal<"left" | "right" | null>(null);
  matchPopup = signal(false);
  myStatus = signal<string | null>(null);
  currentProfile = () => this.profiles()[this.currentIndex()] ?? null;
  ngOnInit() {
    this.profileService.getMyProfile().subscribe({ next: (p) => { this.myStatus.set(p?.status ?? null); }, error: () => {} });
    this.profileService.getProfiles().subscribe({ next: (p) => { this.profiles.set(p); this.loading.set(false); }, error: () => this.loading.set(false) });
  }
  onSwipe(direction: "like" | "dislike") {
    const profile = this.currentProfile();
    if (!profile || this.swiping()) return;
    this.swiping.set(true);
    this.swipeAnim.set(direction === "like" ? "right" : "left");
    this.swipeService.swipe(profile.user_id, direction).subscribe({
      next: (res) => { setTimeout(() => { if (res.matched) this.matchPopup.set(true); this.swipeAnim.set(null); this.currentIndex.update(i => i + 1); this.swiping.set(false); }, 400); },
      error: () => { this.swipeAnim.set(null); this.swiping.set(false); }
    });
  }
}