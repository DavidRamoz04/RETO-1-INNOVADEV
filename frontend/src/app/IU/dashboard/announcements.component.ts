import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AnnouncementsUseCase } from '../../core/Announcements/domain/use-case';
import { ReadConfirmationsUseCase } from '../../core/ReadConfirmations/domain/use-case';
import { AuthUseCase } from '../../core/auth/domain/use-case';
import { IAnnouncements } from '../../core/Announcements/domain/interfaces';
import { IReadConfirmations } from '../../core/ReadConfirmations/domain/interfaces';
import { IAuth } from '../../core/auth/domain/interfaces';

// Extendiendo la interfaz de Announcement para incluir propiedades de UI
interface AnnouncementWithUI extends IAnnouncements.Announcement {
  viewCount?: number;
  isRead?: boolean;
}

@Component({
  selector: 'app-ui-announcements',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './announcements.component.html',
  styleUrl: './announcements.component.scss'
})

export class UIAnnouncementsComponent implements OnInit {
  public currentUser = signal<IAuth.User | null>(null);
  public announcements = signal<AnnouncementWithUI[]>([]);
  public isLoading = signal(false);
  public isMarkingAsRead = signal(false);
  public isCreatingAnnouncement = signal(false);
  public showCreateForm = signal(false);
  public filtersForm: FormGroup;
  public createForm: FormGroup;
  public totalCount = signal(0);
  public currentPage = signal(1);
  public pageSize = signal(10);
  public totalPages = signal(0);
  public readStatusMap = signal<Map<string, boolean>>(new Map());
  
  public priorities = [
    { value: 'low', label: 'Baja', color: '#10b981' },
    { value: 'medium', label: 'Media', color: '#f59e0b' },
    { value: 'high', label: 'Alta', color: '#ef4444' }
  ];
  
  constructor(
    private fb: FormBuilder,
    private router: Router,
    private authUseCase: AuthUseCase,
    private announcementsUseCase: AnnouncementsUseCase,
    private readConfirmationsUseCase: ReadConfirmationsUseCase
  ) {
    this.filtersForm = this.createFiltersForm();
    this.createForm = this.createAnnouncementForm();
  }

  ngOnInit(): void {
    // Get current user
    this.authUseCase.getCurrentUser().subscribe(user => {
      this.currentUser.set(user);
    });
    
    this.setupFilterSubscriptions();
    this.loadAnnouncements();
  }

  private createFiltersForm(): FormGroup {
    return this.fb.group({
      search: [''],
      priority: ['']
    });
  }

  private createAnnouncementForm(): FormGroup {
    return this.fb.group({
      title: ['', [Validators.required]],
      content: ['', [Validators.required]],
      priority: ['medium', [Validators.required]],
      expiresAt: [''],
      tags: ['']
    });
  }

  private setupFilterSubscriptions(): void {
    this.filtersForm.valueChanges.subscribe(() => {
      this.currentPage.set(1);
      this.loadAnnouncements();
    });
  }

  async loadAnnouncements(): Promise<void> {
    try {
      this.isLoading.set(true);

      const request: IAnnouncements.GetPaginatedRequest = {
        page: this.currentPage(),
        pageSize: this.pageSize(),
        search: this.filtersForm.value.search || undefined,
        priority: this.filtersForm.value.priority || undefined,
        isActive: true
      };

      const result = await this.announcementsUseCase.getPaginated(request).toPromise();
      
      if (result) {
        // Extender los anuncios con propiedades de UI
        const announcementsWithUI: AnnouncementWithUI[] = result.announcements.map(announcement => ({
          ...announcement,
          viewCount: Math.floor(Math.random() * 100) + 1, // Simulando viewCount
          isRead: this.readStatusMap().get(announcement.id) || false
        }));
        
        this.announcements.set(announcementsWithUI);
        this.totalCount.set(result.totalCount);
        this.totalPages.set(result.totalPages);
      }

    } catch (error) {
      console.error('Error loading announcements:', error);
    } finally {
      this.isLoading.set(false);
    }
  }

  async markAsRead(announcementId: string): Promise<void> {
    const user = this.currentUser();
    if (!user) return;
    
    try {
      this.isMarkingAsRead.set(true);
      
      const request: IReadConfirmations.MarkAsReadRequest = {
        announcementId,
        userId: user.id
      };
      
      await this.readConfirmationsUseCase.markAsRead(request).toPromise();
      
      // Update local read status
      const currentMap = this.readStatusMap();
      currentMap.set(announcementId, true);
      this.readStatusMap.set(new Map(currentMap));
      
      // Update the announcement in the current list
      const currentAnnouncements = this.announcements();
      const updatedAnnouncements = currentAnnouncements.map(announcement => 
        announcement.id === announcementId 
          ? { ...announcement, isRead: true }
          : announcement
      );
      this.announcements.set(updatedAnnouncements);
      
    } catch (error: any) {
      console.error('Error marking announcement as read:', error);
    } finally {
      this.isMarkingAsRead.set(false);
    }
  }

  onPageChange(page: number): void {
    this.currentPage.set(page);
    this.loadAnnouncements();
  }

  clearFilters(): void {
    this.filtersForm.reset();
  }

  getPriorityInfo(priority: string): { label: string; color: string } {
    const found = this.priorities.find(p => p.value === priority);
    return found || { label: priority, color: '#6b7280' };
  }

  trackByAnnouncementId(index: number, announcement: AnnouncementWithUI): string {
    return announcement.id;
  }

  viewAnnouncement(announcementId: string): void {
    // Navigate to announcement detail view
    this.router.navigate(['/ui/dashboard/announcements', announcementId]);
  }

  get isAdmin(): boolean {
    return this.currentUser()?.role === 'admin';
  }

  formatDate(date: Date | string): string {
    return new Date(date).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  toggleCreateForm(): void {
    this.showCreateForm.update(current => !current);
    if (!this.showCreateForm()) {
      this.createForm.reset();
      this.createForm.patchValue({ priority: 'medium' });
    }
  }

  async createAnnouncement(): Promise<void> {
    if (this.createForm.invalid) {
      this.createForm.markAllAsTouched();
      return;
    }

    const user = this.currentUser();
    if (!user || !this.isAdmin) return;

    try {
      this.isCreatingAnnouncement.set(true);

      const formValue = this.createForm.value;
      const request: IAnnouncements.CreateRequest = {
        title: formValue.title,
        content: formValue.content,
        priority: formValue.priority,
        expiresAt: formValue.expiresAt ? new Date(formValue.expiresAt) : undefined,
        tags: formValue.tags ? formValue.tags.split(',').map((tag: string) => tag.trim()).filter((tag: string) => tag) : undefined
      };

      const result = await this.announcementsUseCase.create(request).toPromise();
      
      if (result) {
        console.log('Announcement created successfully:', result.message);
        this.showCreateForm.set(false);
        this.createForm.reset();
        this.createForm.patchValue({ priority: 'medium' });
        // Reload announcements to show the new one
        this.loadAnnouncements();
      }

    } catch (error: any) {
      console.error('Error creating announcement:', error);
    } finally {
      this.isCreatingAnnouncement.set(false);
    }
  }

  get hasNoAnnouncements(): boolean {
    return this.announcements().length === 0 && !this.isLoading();
  }

  get canCreateAnnouncements(): boolean {
    return this.isAdmin && this.hasNoAnnouncements;
  }
}
