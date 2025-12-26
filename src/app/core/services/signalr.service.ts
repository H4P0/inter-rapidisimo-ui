import { Injectable } from '@angular/core';
import * as signalR from '@microsoft/signalr';
import { Subject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class SignalRService {
  private hubConnection!: signalR.HubConnection;
  public enrollmentUpdate$ = new Subject<string>();

  public startConnection = () => {
    this.hubConnection = new signalR.HubConnectionBuilder()
      .withUrl('https://localhost:7164/enrollmentHub')
      .withAutomaticReconnect()
      .build();

    this.hubConnection
      .start()
      .then(() => console.log('Conexión SignalR iniciada'))
      .catch((err) => console.log('Error conectando a SignalR: ' + err));

    this.hubConnection.on('ReceiveEnrollmentUpdate', (data) => {
      this.enrollmentUpdate$.next(data);
    });
  };
}
