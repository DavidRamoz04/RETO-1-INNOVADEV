import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { IUsers } from '../../core/Users/domain/interfaces';

@Component({
  selector: 'app-ui-dashboard-layout',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard-layout.component.html',
  styleUrl: './dashboard-layout.component.scss'
})
export class UIDashboardLayoutComponent implements OnInit {
  public currentUser = signal<IUsers.User | null>(null);
  public currentRoute = signal('');
  public sidebarCollapsed = signal(false);
  public showUserMenu = signal(false);

  // Navigation items
  public navigationItems = [
    {
      icon: 'dashboard',
      label: 'Dashboard',
      route: '/ui/dashboard',
      active: true
    },
    {
      icon: 'announcements',
      label: 'Announcements',
      route: '/ui/dashboard/announcements',
      active: false
    },
    {
      icon: 'messages',
      label: 'Messages',
      route: '/ui/dashboard/messages',
      active: false
    },
    {
      icon: 'users',
      label: 'Users',
      route: '/ui/dashboard/users',
      active: false,
      adminOnly: true
    },
    {
      icon: 'roles',
      label: 'Roles',
      route: '/ui/dashboard/roles',
      active: false,
      adminOnly: true
    },
    {
      icon: 'settings',
      label: 'Settings',
      route: '/ui/dashboard/settings',
      active: false
    }
  ];

  constructor(
    private router: Router
  ) {}

  ngOnInit(): void {
    
    // Track current route for active nav highlighting
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        this.currentRoute.set(event.urlAfterRedirects);
        this.updateActiveNavigation(event.urlAfterRedirects);
      });
  }

  get isAdmin(): boolean {
    return this.currentUser()?.roleName === 'admin';
  }

  private updateActiveNavigation(currentRoute: string): void {
    this.navigationItems = this.navigationItems.map(item => ({
      ...item,
      active: currentRoute.startsWith(item.route)
    }));
  }

  toggleSidebar(): void {
    this.sidebarCollapsed.set(!this.sidebarCollapsed());
  }

  toggleUserMenu(): void {
    this.showUserMenu.set(!this.showUserMenu());
  }

  navigateTo(route: string): void {
    this.router.navigate([route]);
  }

  logout(): void {
    this.router.navigate(['/ui/login']);
  }

  // Icon SVG paths
  getIconPath(iconName: string): string {
    const icons: { [key: string]: string } = {
      dashboard: 'M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z',
      announcements: 'M18.5 4l-1.16-2.32c-.51-1.02-1.85-1.02-2.36 0L13.5 4H6c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-7.5z',
      messages: 'M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z',
      users: 'M16 7c0 2.21-1.79 4-4 4s-4-1.79-4-4 1.79-4 4-4 4 1.79 4 4zM12 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm0 4c-2.67 0-8 1.34-8 4v3h16v-3c0-2.66-5.33-4-8-4z',
      roles: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z',
      settings: 'M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.07-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61 l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41 h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.74,8.87 C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.8,11.69,4.8,12s0.02,0.64,0.07,0.94l-2.03,1.58 c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54 c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.44-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96 c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.47-0.12-0.61L19.14,12.94z M12,15.6c-1.98,0-3.6-1.62-3.6-3.6 s1.62-3.6,3.6-3.6s3.6,1.62,3.6,3.6S13.98,15.6,12,15.6z'
    };
    return icons[iconName] || '';
  }
}
