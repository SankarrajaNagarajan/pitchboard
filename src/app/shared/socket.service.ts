// src/app/shared/socket.service.ts
import { Injectable } from '@angular/core';
import { io, Socket } from 'socket.io-client';
import { Observable, Subject } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class SocketService {
  private socket?: Socket;
  private url = environment.backendUrl || 'http://127.0.0.1:5000';

  // Subjects to re-emit socket events as Observables
  private sessionStarted$ = new Subject<any>();
  private transcript$ = new Subject<any>();
  private feedback$ = new Subject<any>();
  private transcriptAck$ = new Subject<any>();
  private connectError$ = new Subject<any>();

  // Public observables
  public onSessionStarted(): Observable<any> { return this.sessionStarted$.asObservable(); }
  public onTranscript(): Observable<any> { return this.transcript$.asObservable(); }
  public onFeedback(): Observable<any> { return this.feedback$.asObservable(); }
  public onTranscriptAck(): Observable<any> { return this.transcriptAck$.asObservable(); }
  public onConnectError(): Observable<any> { return this.connectError$.asObservable(); }

  constructor() {}

  /**
   * Connect using a JWT token. Call this after successful login (store token in localStorage then call).
   * If already connected, it will disconnect and reconnect with the new token.
   */
  connectWithToken(token: string) {
    // If existing socket, clean up first
    if (this.socket) {
      try { this.socket.removeAllListeners(); this.socket.disconnect(); } catch { /* ignore */ }
      this.socket = undefined;
    }

    // Create socket passing token in handshake auth
    this.socket = io(this.url, {
      transports: ['websocket', 'polling'],
      auth: { token },
      // optional reconnection settings (tweak as needed)
      reconnection: true,
      reconnectionAttempts: Infinity,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
    });

    // Core socket listeners -> push into subjects
    this.socket.on('connect', () => {
      console.log('[Socket] connected', this.socket?.id);
    });

    this.socket.on('connect_error', (err: any) => {
      console.error('[Socket] connect_error', err);
      this.connectError$.next(err);
    });

    this.socket.on('session-started', (data: any) => {
      this.sessionStarted$.next(data);
    });

    this.socket.on('transcript', (data: any) => {
      this.transcript$.next(data);
    });

    this.socket.on('transcript-ack', (data: any) => {
      this.transcriptAck$.next(data);
    });

    this.socket.on('feedback', (data: any) => {
      this.feedback$.next(data);
    });

    this.socket.on('disconnect', (reason: any) => {
      console.log('[Socket] disconnected', reason);
    });
  }

  // Simple helper to connect with token from localStorage (if present)
  connectFromStorage() {
    const token = localStorage.getItem('access_token');
    if (token) this.connectWithToken(token);
  }

  // Start a new session (server should create Postgres session and return sessionId)
  startSession(meta: any = {}) {
    if (!this.socket) throw new Error('Socket not connected');
    this.socket.emit('start-session', meta);
  }

  // Send audio chunk (ArrayBuffer or Blob)
  sendAudioChunk(chunk: ArrayBuffer | Blob) {
    if (!this.socket) throw new Error('Socket not connected');
    // Socket.IO supports binary; send raw ArrayBuffer or Blob
    this.socket.emit('audio-chunk', chunk);
  }

  // End session: server will compute/save feedback
  endSession() {
    if (!this.socket) throw new Error('Socket not connected');
    this.socket.emit('end-session');
  }

  // Manual disconnect
  disconnect() {
    if (!this.socket) return;
    try {
      this.socket.removeAllListeners();
      this.socket.disconnect();
    } catch { /* ignore */ }
    this.socket = undefined;
  }
}
