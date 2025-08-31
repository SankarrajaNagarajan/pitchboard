import { Component } from '@angular/core';
import { SocketService } from '../shared/socket.service';
import { MatButtonModule } from '@angular/material/button';
import { NgFor, NgIf } from '@angular/common';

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

  constructor(private socketService: SocketService) {
    console.log("TraineeComponent constructed ");
  }



   start() {
    navigator.mediaDevices.getUserMedia({ audio: true }).then(stream => {
      this.mediaRecorder = new MediaRecorder(stream);
      this.mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          event.data.arrayBuffer().then(buffer => {
            this.socketService.sendAudioChunk(buffer);
          });
        }
      };
      this.mediaRecorder.start(500);
      this.isRecording = true;
    });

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

