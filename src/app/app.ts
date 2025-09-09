import { Component } from '@angular/core';
import { AuthService } from './shared/auth.service';
import { NgFor, NgIf } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { SocketService } from './shared/socket.service';
import { TraineeComponent } from './trainee/trainee';
import { RouterOutlet,Router  } from '@angular/router';  


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [MatButtonModule, RouterOutlet],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App {
  transcript: string[] = [];
  feedback: any;

  isLoggedIn = false;

  constructor(private socketService: SocketService, private router: Router, private auth: AuthService) {
    this.isLoggedIn = !!this.auth.getToken();
  }

  ngOnInit() {
    this.isLoggedIn = !!this.auth.getToken();
  }

  onLogin() {
    this.isLoggedIn = true;
  }

  logout() {
    this.auth.logout();
    this.isLoggedIn = false;
    this.router.navigate(['/']);
  }

  // start() {
  //   this.socketService.startSession();
  //   this.socketService.onTranscript().subscribe((d: any) => this.transcript.push(d.text));
  //   this.socketService.onFeedback().subscribe((d: any) => this.feedback = d);
  // }
  
   goTo(path: string) {
    this.router.navigate([`/${path}`]);
  }
}
