import { Component, inject, OnInit, OnDestroy, signal, ElementRef, ViewChild } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { ReactiveFormsModule, FormControl } from "@angular/forms";
import { MessageService } from "../../services/message.service";
import { MatchService } from "../../services/match.service";
import { EventService } from "../../services/event.service";
import { AuthService } from "../../services/auth.service";
import { Message, Match } from "../../models/user.model";
import { TimeAgoPipe } from "../../pipes/time-ago.pipe";

@Component({
  selector: "app-chat",
  standalone: true,
  imports: [ReactiveFormsModule, TimeAgoPipe],
  templateUrl: "./chat.component.html",
  styleUrl: "./chat.component.scss"
})
export class ChatComponent implements OnInit, OnDestroy {
  @ViewChild("messagesContainer") messagesContainer!: ElementRef;
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private messageService = inject(MessageService);
  private matchService = inject(MatchService);
  private eventService = inject(EventService);
  private authService = inject(AuthService);
  matchId = 0;
  messages = signal<Message[]>([]);
  match = signal<Match | null>(null);
  loading = signal(true);
  eating = signal(false);
  eatMessage = signal("");
  messageCtrl = new FormControl("");
  private pollInterval: any;
  myId = () => this.authService.user()?.id ?? 0;
  canEat = () => {
    const m = this.match();
    if (!m) return false;
    const myProfile = this.authService.user()?.profile;
    const otherProfile = m.other_user.profile;
    if (!myProfile || !otherProfile) return false;
    return (myProfile.type === "zombie" && otherProfile.type === "survivor" && otherProfile.status !== "dead");
  };
  ngOnInit() {
    this.matchId = +this.route.snapshot.paramMap.get("matchId")!;
    this.matchService.getMatches().subscribe({ next: (matches) => { const m = matches.find(x => x.match_id === this.matchId); if (m) this.match.set(m); } });
    this.loadMessages();
    this.pollInterval = setInterval(() => this.pollMessages(), 3000);
  }
  ngOnDestroy() { clearInterval(this.pollInterval); }
  loadMessages() {
    this.messageService.getMessages(this.matchId).subscribe({
      next: (msgs) => { this.messages.set(msgs); this.loading.set(false); setTimeout(() => this.scrollToBottom(), 100); },
      error: () => this.loading.set(false)
    });
  }
  pollMessages() {
    this.messageService.getMessages(this.matchId).subscribe({
      next: (msgs) => { if (msgs.length !== this.messages().length) { this.messages.set(msgs); setTimeout(() => this.scrollToBottom(), 50); } }
    });
  }
  sendMessage() {
    const body = this.messageCtrl.value?.trim();
    if (!body) return;
    this.messageCtrl.setValue("");
    this.messageService.sendMessage(this.matchId, body).subscribe({ next: (msg) => { this.messages.update(m => [...m, msg]); setTimeout(() => this.scrollToBottom(), 50); } });
  }
  onEat() {
    this.eating.set(true);
    this.eventService.eat(this.matchId).subscribe({ next: (res) => { this.eatMessage.set(res.message); this.eating.set(false); }, error: () => this.eating.set(false) });
  }
  goBack() { this.router.navigate(["/matches"]); }
  private scrollToBottom() { if (this.messagesContainer) { this.messagesContainer.nativeElement.scrollTop = this.messagesContainer.nativeElement.scrollHeight; } }
}