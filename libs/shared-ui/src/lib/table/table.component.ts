import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface TableColumn {
  key: string;
  label: string;
  type?: 'text' | 'number' | 'date' | 'boolean' | 'image' | 'actions' | 'badge' | 'link';
  sortable?: boolean;
  filterable?: boolean;
  width?: string;
  align?: 'left' | 'center' | 'right';
  format?: (value: any, row: any) => string;
  badgeColors?: Record<string, string>;
  actions?: TableAction[];
}

export interface TableAction {
  icon: string;
  label: string;
  action: string;
  color?: 'primary' | 'success' | 'warning' | 'danger' | 'info';
  condition?: (row: any) => boolean;
}

export interface TableConfig {
  columns: TableColumn[];
  selectable?: boolean;
  paginated?: boolean;
  pageSize?: number;
  pageSizeOptions?: number[];
  searchable?: boolean;
  searchPlaceholder?: string;
  striped?: boolean;
  hoverable?: boolean;
  bordered?: boolean;
  compact?: boolean;
  emptyMessage?: string;
  loading?: boolean;
}

export interface TableEvent {
  type: 'sort' | 'page' | 'select' | 'action' | 'search';
  payload: any;
}

@Component({
  selector: 'lib-table',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './table.component.html',
  styleUrl: './table.component.scss',
})
export class TableComponent implements OnInit {
  @Input() data: any[] = [];
  @Input() config: TableConfig = { columns: [] };
  @Output() tableEvent = new EventEmitter<TableEvent>();

  filteredData: any[] = [];
  displayData: any[] = [];
  selectedRows: Set<any> = new Set();
  selectAll = false;

  searchTerm = '';
  sortColumn = '';
  sortDirection: 'asc' | 'desc' = 'asc';

  currentPage = 1;
  totalPages = 1;

  ngOnInit(): void {
    this.applyFilters();
  }

  ngOnChanges(): void {
    this.applyFilters();
  }

  applyFilters(): void {
    let result = [...this.data];

    // Search filter
    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      result = result.filter((row) =>
        this.config.columns.some((col) => {
          const value = this.getNestedValue(row, col.key);
          return value?.toString().toLowerCase().includes(term);
        })
      );
    }

    // Sorting
    if (this.sortColumn) {
      result.sort((a, b) => {
        const aVal = this.getNestedValue(a, this.sortColumn);
        const bVal = this.getNestedValue(b, this.sortColumn);
        let comparison = 0;
        if (aVal > bVal) comparison = 1;
        if (aVal < bVal) comparison = -1;
        return this.sortDirection === 'desc' ? -comparison : comparison;
      });
    }

    this.filteredData = result;
    this.totalPages = Math.ceil(result.length / (this.config.pageSize || 10));
    this.applyPagination();
  }

  applyPagination(): void {
    if (this.config.paginated) {
      const pageSize = this.config.pageSize || 10;
      const start = (this.currentPage - 1) * pageSize;
      this.displayData = this.filteredData.slice(start, start + pageSize);
    } else {
      this.displayData = this.filteredData;
    }
  }

  getNestedValue(obj: any, path: string): any {
    return path.split('.').reduce((o, p) => o?.[p], obj);
  }

  onSearch(): void {
    this.currentPage = 1;
    this.applyFilters();
    this.tableEvent.emit({ type: 'search', payload: this.searchTerm });
  }

  onSort(column: TableColumn): void {
    if (!column.sortable) return;

    if (this.sortColumn === column.key) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortColumn = column.key;
      this.sortDirection = 'asc';
    }

    this.applyFilters();
    this.tableEvent.emit({
      type: 'sort',
      payload: { column: column.key, direction: this.sortDirection },
    });
  }

  onPageChange(page: number): void {
    if (page < 1 || page > this.totalPages) return;
    this.currentPage = page;
    this.applyPagination();
    this.tableEvent.emit({ type: 'page', payload: page });
  }

  onPageSizeChange(size: number): void {
    this.config.pageSize = size;
    this.currentPage = 1;
    this.applyFilters();
  }

  onSelectAll(): void {
    if (this.selectAll) {
      this.displayData.forEach((row) => this.selectedRows.add(row));
    } else {
      this.selectedRows.clear();
    }
    this.tableEvent.emit({ type: 'select', payload: Array.from(this.selectedRows) });
  }

  onSelectRow(row: any): void {
    if (this.selectedRows.has(row)) {
      this.selectedRows.delete(row);
    } else {
      this.selectedRows.add(row);
    }
    this.selectAll = this.selectedRows.size === this.displayData.length;
    this.tableEvent.emit({ type: 'select', payload: Array.from(this.selectedRows) });
  }

  isSelected(row: any): boolean {
    return this.selectedRows.has(row);
  }

  onAction(action: TableAction, row: any): void {
    this.tableEvent.emit({ type: 'action', payload: { action: action.action, row } });
  }

  getCellValue(row: any, column: TableColumn): string {
    const value = this.getNestedValue(row, column.key);
    if (column.format) {
      return column.format(value, row);
    }
    if (column.type === 'date' && value) {
      return new Date(value).toLocaleDateString();
    }
    if (column.type === 'boolean') {
      return value ? 'Yes' : 'No';
    }
    return value ?? '-';
  }

  getBadgeClass(value: string, column: TableColumn): string {
    if (column.badgeColors?.[value]) {
      return `badge-${column.badgeColors[value]}`;
    }
    return 'badge-default';
  }

  shouldShowAction(action: TableAction, row: any): boolean {
    return action.condition ? action.condition(row) : true;
  }

  getPages(): number[] {
    const pages: number[] = [];
    const maxVisible = 5;
    let start = Math.max(1, this.currentPage - Math.floor(maxVisible / 2));
    const end = Math.min(this.totalPages, start + maxVisible - 1);

    if (end - start + 1 < maxVisible) {
      start = Math.max(1, end - maxVisible + 1);
    }

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    return pages;
  }
}
