import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthUseCase } from '../../core/auth/domain/use-case';
import { CommunicationUseCase } from '../../core/Communication/domain/use-case';
import { ICommunication } from '../../core/Communication/domain/interfaces';
import { IAuth } from '../../core/auth/domain/interfaces';

interface DashboardStats {
  earnings: {
    monthly: number;
    annual: number;
  };
  tasks: {
    completed: number;
    total: number;
    percentage: number;
  };
  pendingRequests: number;
}

interface Project {
  name: string;
  progress: number;
  color: string;
}

@Component({
  selector: 'app-ui-dashboard-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard-home.component.html',
  styleUrl: './dashboard-home.component.scss'
})
export class UIDashboardHomeComponent implements OnInit {
  public currentUser = signal<IAuth.User | null>(null);
  public isLoading = signal(true);
  public stats = signal<DashboardStats>({
    earnings: { monthly: 40000, annual: 215000 },
    tasks: { completed: 50, total: 100, percentage: 50 },
    pendingRequests: 18
  });

  public projects = signal<Project[]>([
    { name: 'Server Migration', progress: 20, color: '#ef4444' },
    { name: 'Sales Tracking', progress: 40, color: '#f59e0b' },
    { name: 'Customer Database', progress: 60, color: '#3b82f6' },
    { name: 'Payout Details', progress: 80, color: '#10b981' }
  ]);

  public recentAnnouncements = signal<any[]>([]);
  public chartData = signal<any>(null);

  constructor(
    private authService: AuthUseCase,
    private communicationUseCase: CommunicationUseCase
  ) {}

  ngOnInit(): void {
    // Get current user from auth service
    this.authService.getCurrentUser().subscribe(user => {
      this.currentUser.set(user);
      if (user) {
        this.loadDashboardData();
      }
    });
    this.generateChartData();
  }

  private async loadDashboardData(): Promise<void> {
    try {
      const user = this.currentUser();
      if (user) {
        // Load unread communications count
        const unreadRequest: ICommunication.GetUnreadCountRequest = {
          userId: user.id
        };
        
        const unreadCountResponse = await this.communicationUseCase.getUnreadCount(unreadRequest).toPromise();
        
        // Load recent unread communications
        const unreadRequest2: ICommunication.GetUnreadRequest = {
          userId: user.id,
          category: 'announcement'
        };
        
        const unreadResponse = await this.communicationUseCase.getUnread(unreadRequest2).toPromise();
        
        if (unreadCountResponse && unreadResponse) {
          // Set recent communications
          this.recentAnnouncements.set(unreadResponse.communications || []);
          
          // Update stats with real data
          this.stats.update(current => ({
            ...current,
            tasks: {
              completed: Math.max(0, 100 - unreadCountResponse.count),
              total: 100,
              percentage: Math.max(0, 100 - unreadCountResponse.count)
            },
            pendingRequests: unreadCountResponse.urgentCount || 0
          }));
        }
      }
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      this.isLoading.set(false);
    }
  }

  private generateChartData(): void {
    // Generate sample chart data for earnings overview
    const months = ['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov'];
    const earnings = [10000, 15000, 12000, 18000, 22000, 25000];
    
    this.chartData.set({
      months,
      earnings,
      maxEarning: Math.max(...earnings)
    });
  }

  get isAdmin(): boolean {
    return this.currentUser()?.role === 'admin';
  }

  generateReport(): void {
    // Implement report generation logic
    console.log('Generating report...');
  }

  getProgressColor(progress: number): string {
    if (progress >= 80) return '#10b981';
    if (progress >= 60) return '#3b82f6';
    if (progress >= 40) return '#f59e0b';
    return '#ef4444';
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  }

  getChartHeight(earning: number): number {
    const maxHeight = 200;
    const maxEarning = this.chartData()?.maxEarning || 25000;
    return (earning / maxEarning) * maxHeight;
  }
}
