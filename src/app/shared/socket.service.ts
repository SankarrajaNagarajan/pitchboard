
import { Injectable } from '@angular/core';
import { io, Socket } from 'socket.io-client';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class SocketService {
  private socket: Socket;

  constructor() {
     console.log("Connecting to socket:", "http://127.0.0.1:5000");
   this.socket = io(environment.backendUrl, {
    transports: ['websocket', 'polling']
  });
  }

  startSession() {
    this.socket.emit('start-audio');
  }

  sendAudioChunk(chunk: ArrayBuffer) {
  this.socket.emit("audio-chunk", chunk);
}
endSession() {
  this.socket.emit("end-audio");
}

  onTranscript(): Observable<any> {
    return new Observable(observer => {
      this.socket.on('transcript', (data) => observer.next(data));
    });
  }

  onFeedback(): Observable<any> {
    return new Observable(observer => {
      this.socket.on('feedback', (data) => observer.next(data));
    });
  }
}
