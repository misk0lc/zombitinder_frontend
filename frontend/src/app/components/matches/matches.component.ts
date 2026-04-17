import { Component, inject, OnInit, signal } from "@angular/core";
import { Router } from "@angular/router";
import { MatchService } from "../../services/match.service";
import { Match } from "../../models/user.model";
import { TimeAgoPipe } from "../../pipes/time-ago.pipe";

@Component({
  selector: "app-matches",
  standalone: true,
  imports: [TimeAgoPipe],
  templateUrl: "./matches.component.html",
  styleUrl: "./matches.component.scss"
})
export class MatchesComponent implements OnInit {
  private matchService = inject(MatchService);
  private router = inject(Router);
  matches = signal<Match[]>([]);
  loading = signal(true);
  ngOnInit() {
    this.matchService.getMatches().subscribe({
      next: (m) => { this.matches.set(m); this.loading.set(false); },
      error: () => this.loading.set(false)
    });
  }
  openChat(matchId: number) { this.router.navigate(["/chat", matchId]); }
}