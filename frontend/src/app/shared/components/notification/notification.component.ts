// import { Component, OnInit, OnDestroy } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { Subscription } from 'rxjs';
// import { NotificationService, Notification } from '../../../core/services/notification.service';

// @Component({
//   selector: 'app-notification',
//   standalone: true,
//   imports: [CommonModule],
//   template: `
//     <div class="notification-container">
//       <div 
//         *ngFor="let notification of notifications; trackBy: trackByNotificationId"
//         class="notification"
//         [ngClass]="'notification-' + notification.type"
//         [@slideIn]>
        
//         <div class="notification-icon">
//           <span [innerHTML]="getIcon(notification.type)"></span>
//         </div>
        
//         <div class="notification-content">
//           <h4 class="notification-title">{{ notification.title }}</h4>
//           <p class="notification-message">{{ notification.message }}</p>
//         </div>
        
//         <button 
//           class="notification-close"
//           (click)="removeNotification(notification.id)"
//           aria-label="Cerrar notificación">
//           ×
//         </button>
//       </div>
//     </div>
//   `,
//   styles: [`
//     .notification-container {
//       position: fixed;
//       top: 1rem;
//       right: 1rem;
//       z-index: 10000;
//       max-width: 400px;
//       width: 100%;
//     }

//     .notification {
//       display: flex;
//       align-items: flex-start;
//       padding: 1rem;
//       margin-bottom: 0.5rem;
//       border-radius: 0.5rem;
//       box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
//       background: white;
//       border-left: 4px solid;
//       animation: slideIn 0.3s ease-out;
//     }

//     .notification-success {
//       border-left-color: #10b981;
//     }

//     .notification-error {
//       border-left-color: #ef4444;
//     }

//     .notification-warning {
//       border-left-color: #f59e0b;
//     }

//     .notification-info {
//       border-left-color: #3b82f6;
//     }

//     .notification-icon {
//       margin-right: 0.75rem;
//       flex-shrink: 0;
//     }

//     .notification-content {
//       flex: 1;
//     }

//     .notification-title {
//       margin: 0 0 0.25rem 0;
//       font-size: 0.875rem;
//       font-weight: 600;
//       color: #1f2937;
//     }

//     .notification-message {
//       margin: 0;
//       font-size: 0.8rem;
//       color: #6b7280;
//       line-height: 1.4;
//     }

//     .notification-close {
//       background: none;
//       border: none;
//       font-size: 1.25rem;
//       color: #9ca3af;
//       cursor: pointer;
//       padding: 0;
//       margin-left: 0.5rem;
//       line-height: 1;
//     }

//     .notification-close:hover {
//       color: #6b7280;
//     }

//     @keyframes slideIn {
//       from {
//         transform: translateX(100%);
//         opacity: 0;
//       }
//       to {
//         transform: translateX(0);
//         opacity: 1;
//       }
//     }

//     @media (max-width: 640px) {
//       .notification-container {
//         left: 1rem;
//         right: 1rem;
//         max-width: none;
//       }
//     }
//   `]
// })
// export class NotificationComponent implements OnInit, OnDestroy {
//   notifications: Notification[] = [];
//   private subscription: Subscription = new Subscription();

//   // constructor(private notificationService: NotificationService) {}

//   ngOnInit(): void {
//     this.subscription.add(
//       this.notificationService.getNotifications().subscribe(
//         notifications => this.notifications = notifications
//       )
//     );
//   }

//   ngOnDestroy(): void {
//     this.subscription.unsubscribe();
//   }

//   removeNotification(id: string): void {
//     this.notificationService.removeNotification(id);
//   }

//   trackByNotificationId(index: number, notification: Notification): string {
//     return notification.id;
//   }

//   getIcon(type: string): string {
//     const icons = {
//       success: '✓',
//       error: '✕',
//       warning: '⚠',
//       info: 'ℹ'
//     };
//     return icons[type as keyof typeof icons] || 'ℹ';
//   }
// }
