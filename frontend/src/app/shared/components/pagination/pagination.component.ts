import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface PaginationEvent {
  page: number;
  limit: number;
}

@Component({
  selector: 'app-pagination',
  standalone: true,
  imports: [CommonModule],
  template: `
    <nav aria-label="Paginación" *ngIf="totalPages > 1">
      <ul class="pagination">
        <li class="page-item" [class.disabled]="currentPage === 1">
          <button 
            class="page-link" 
            (click)="goToPage(1)"
            [disabled]="currentPage === 1"
            aria-label="Primera página">
            ««
          </button>
        </li>
        
        <li class="page-item" [class.disabled]="currentPage === 1">
          <button 
            class="page-link" 
            (click)="goToPage(currentPage - 1)"
            [disabled]="currentPage === 1"
            aria-label="Página anterior">
            ‹
          </button>
        </li>

        <li 
          *ngFor="let page of visiblePages" 
          class="page-item" 
          [class.active]="page === currentPage">
          <button 
            class="page-link" 
            (click)="goToPage(page)"
            [attr.aria-label]="'Página ' + page"
            [attr.aria-current]="page === currentPage ? 'page' : null">
            {{ page }}
          </button>
        </li>

        <li class="page-item" [class.disabled]="currentPage === totalPages">
          <button 
            class="page-link" 
            (click)="goToPage(currentPage + 1)"
            [disabled]="currentPage === totalPages"
            aria-label="Página siguiente">
            ›
          </button>
        </li>
        
        <li class="page-item" [class.disabled]="currentPage === totalPages">
          <button 
            class="page-link" 
            (click)="goToPage(totalPages)"
            [disabled]="currentPage === totalPages"
            aria-label="Última página">
            »»
          </button>
        </li>
      </ul>
      
      <div class="pagination-info">
        Mostrando {{ startItem }} - {{ endItem }} de {{ totalItems }} elementos
      </div>
    </nav>
  `,
  styles: [`
    .pagination {
      display: flex;
      list-style: none;
      padding: 0;
      margin: 1rem 0;
      justify-content: center;
      gap: 0.25rem;
    }

    .page-item {
      display: flex;
    }

    .page-link {
      padding: 0.5rem 0.75rem;
      border: 1px solid #dee2e6;
      background-color: white;
      color: #007bff;
      text-decoration: none;
      cursor: pointer;
      border-radius: 0.25rem;
      transition: all 0.2s ease;
    }

    .page-link:hover:not(:disabled) {
      background-color: #e9ecef;
      border-color: #adb5bd;
    }

    .page-link:disabled {
      color: #6c757d;
      background-color: white;
      border-color: #dee2e6;
      cursor: not-allowed;
    }

    .page-item.active .page-link {
      background-color: #007bff;
      border-color: #007bff;
      color: white;
    }

    .page-item.disabled .page-link {
      color: #6c757d;
      background-color: white;
      border-color: #dee2e6;
    }

    .pagination-info {
      text-align: center;
      color: #6c757d;
      font-size: 0.875rem;
      margin-top: 0.5rem;
    }
  `]
})
export class PaginationComponent implements OnChanges {
  @Input() currentPage: number = 1;
  @Input() totalItems: number = 0;
  @Input() itemsPerPage: number = 10;
  @Input() maxVisiblePages: number = 5;
  
  @Output() pageChange = new EventEmitter<PaginationEvent>();

  totalPages: number = 0;
  visiblePages: number[] = [];
  startItem: number = 0;
  endItem: number = 0;

  ngOnChanges(changes: SimpleChanges): void {
    this.calculatePagination();
  }

  private calculatePagination(): void {
    this.totalPages = Math.ceil(this.totalItems / this.itemsPerPage);
    this.calculateVisiblePages();
    this.calculateItemRange();
  }

  private calculateVisiblePages(): void {
    const half = Math.floor(this.maxVisiblePages / 2);
    let start = Math.max(1, this.currentPage - half);
    let end = Math.min(this.totalPages, start + this.maxVisiblePages - 1);

    if (end - start + 1 < this.maxVisiblePages) {
      start = Math.max(1, end - this.maxVisiblePages + 1);
    }

    this.visiblePages = [];
    for (let i = start; i <= end; i++) {
      this.visiblePages.push(i);
    }
  }

  private calculateItemRange(): void {
    this.startItem = (this.currentPage - 1) * this.itemsPerPage + 1;
    this.endItem = Math.min(this.currentPage * this.itemsPerPage, this.totalItems);
  }

  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages && page !== this.currentPage) {
      this.pageChange.emit({
        page,
        limit: this.itemsPerPage
      });
    }
  }
}
