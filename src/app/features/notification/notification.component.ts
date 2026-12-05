import { Component, inject, signal } from '@angular/core';
import { NoficationsService } from './services/nofications.service';
import { RouterLink } from '@angular/router';
import { Notification } from './model/notification.interface';
import { DatePipe } from '@angular/common';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-notification',
  imports: [RouterLink, DatePipe, TranslatePipe],
  templateUrl: './notification.component.html',
  styleUrl: './notification.component.css',
})
export class NotificationComponent {
  private readonly noficationsService = inject(NoficationsService);
  showNotications = signal<Notification[]>([]);
  readCount = signal(0);
  ngOnInit(): void {
    this.getNofication();
    this.getUnreadCount();
  }

  getNofication() {
    this.noficationsService.getAllNofication().subscribe({
      next: (res) => {
        this.showNotications.set(res.data.notifications);
      },
    });
  }
  getUnreadCount() {
    this.noficationsService.getUnreadCount().subscribe({
      next: (res) => {
        console.log('unread count', res.data.unreadCount);
        this.readCount.set(res.data.unreadCount);
      },
    });
  }
  readnofi(id: string) {
    this.noficationsService.readNofi(id).subscribe({
      next: (res) => {
        console.log(res);
        this.getUnreadCount();
        this.getNofication();
      },
    });
  }
  ReadAll() {
    this.noficationsService.readAll().subscribe({
      next: (res) => {
        console.log(res);
      },
    });
  }
}
