import { Component } from '@angular/core';
import { SocketService } from '../shared/socket.service';
import { MatButtonModule } from '@angular/material/button';
import { NgFor, NgIf } from '@angular/common';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-trainee',
  standalone: true,
  imports: [MatButtonModule, NgFor, NgIf], 
  templateUrl: './trainee.html',
  styleUrls: ['./trainee.scss']       
})
export class TraineeComponent {             
  transcript: string[] = [];
  feedback: any;
  private mediaRecorder?: MediaRecorder;
  isRecording = false;

  constructor(
    private socketService: SocketService,
    private snackBar: MatSnackBar
  ) {
    console.log("TraineeComponent constructed ");
  }



   start() {
  // Ensure socket is connected with token before recording
  const token = localStorage.getItem('access_token');
  if (!token) {
    this.snackBar.open('Please login first!', 'Close', { duration: 3000 });
    return;
  }
  this.socketService.connectWithToken(token);

  // Start a session (backend will create a row in Postgres)
  this.socketService.startSession();

  // Listen for session-started (optional: use sessionId if returned)
  this.socketService.onSessionStarted().subscribe((d: any) => {
    console.log('Session started ✅', d);
  });

  // Now start recording
  navigator.mediaDevices.getUserMedia({ audio: true }).then(stream => {
    this.mediaRecorder = new MediaRecorder(stream);
    this.mediaRecorder.ondataavailable = (event) => {
      if (event.data.size > 0) {
        event.data.arrayBuffer().then(buffer => {
          this.socketService.sendAudioChunk(buffer); // only works if socket connected
        });
      }
    };
    this.mediaRecorder.start(500);
    this.isRecording = true;
  });

  // Subscribe to transcript and feedback
  this.socketService.onTranscript().subscribe((d: any) => this.transcript.push(d.text));
  this.socketService.onFeedback().subscribe((d: any) => this.feedback = d);
}


  stop() {
    if (this.mediaRecorder && this.isRecording) {
      this.mediaRecorder.stop();
      this.isRecording = false;
      this.socketService.endSession();
    }
  
}
}

