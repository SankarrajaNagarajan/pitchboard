import { Component } from '@angular/core';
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

  constructor(private socketService: SocketService , private router: Router) {}

  // start() {
  //   this.socketService.startSession();
  //   this.socketService.onTranscript().subscribe((d: any) => this.transcript.push(d.text));
  //   this.socketService.onFeedback().subscribe((d: any) => this.feedback = d);
  // }
  
   goTo(path: string) {
    console.log("Navigating to:", path);
    this.router.navigate([`/${path}`]);
  }
}
