import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  TableComponent,
  TableConfig,
  TableEvent,
  DynamicFormComponent,
  FormConfig,
  DynamicInputComponent,
  InputConfig,
} from '@shared-ui';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule, TableComponent, DynamicFormComponent, DynamicInputComponent],
  selector: 'app-admin-entry',
  templateUrl: './entry.html',
  styleUrl: './entry.scss',
})
export class RemoteEntry {
  // Search input config
  searchConfig: InputConfig = {
    type: 'text',
    name: 'search',
    placeholder: 'Search products...',
    icon: '🔍',
  };

  searchTerm = '';

  // Products Table
  tableConfig: TableConfig = {
    columns: [
      { key: 'id', label: 'SKU', sortable: true, width: '100px' },
      { key: 'image', label: 'Image', type: 'image', width: '70px' },
      { key: 'name', label: 'Product Name', sortable: true },
      { key: 'category', label: 'Category', type: 'badge', badgeColors: { Electronics: 'primary', Clothing: 'info', Books: 'success', Home: 'warning' } },
      { key: 'price', label: 'Price', sortable: true, format: (val) => `$${val.toFixed(2)}` },
      { key: 'stock', label: 'Stock', sortable: true, format: (val) => val > 0 ? val.toString() : 'Out of stock' },
      { key: 'status', label: 'Status', type: 'badge', badgeColors: { Published: 'success', Draft: 'warning', Archived: 'danger' } },
      {
        key: 'actions',
        label: 'Actions',
        type: 'actions',
        actions: [
          { icon: '✏️', label: 'Edit', action: 'edit', color: 'primary' },
          { icon: '📋', label: 'Duplicate', action: 'duplicate', color: 'info' },
          { icon: '🗑️', label: 'Delete', action: 'delete', color: 'danger' },
        ],
      },
    ],
    paginated: true,
    pageSize: 10,
    searchable: false,
    selectable: true,
    hoverable: true,
    bordered: true,
  };

  products = [
    { id: 'SKU001', image: 'https://picsum.photos/40/40?random=1', name: 'Wireless Headphones', category: 'Electronics', price: 99.99, stock: 50, status: 'Published' },
    { id: 'SKU002', image: 'https://picsum.photos/40/40?random=2', name: 'Smart Watch Pro', category: 'Electronics', price: 299.99, stock: 25, status: 'Published' },
    { id: 'SKU003', image: 'https://picsum.photos/40/40?random=3', name: 'Cotton T-Shirt', category: 'Clothing', price: 29.99, stock: 100, status: 'Published' },
    { id: 'SKU004', image: 'https://picsum.photos/40/40?random=4', name: 'JavaScript Guide', category: 'Books', price: 49.99, stock: 30, status: 'Published' },
    { id: 'SKU005', image: 'https://picsum.photos/40/40?random=5', name: 'Desk Lamp', category: 'Home', price: 45.00, stock: 0, status: 'Draft' },
    { id: 'SKU006', image: 'https://picsum.photos/40/40?random=6', name: 'Bluetooth Speaker', category: 'Electronics', price: 79.99, stock: 40, status: 'Published' },
    { id: 'SKU007', image: 'https://picsum.photos/40/40?random=7', name: 'Winter Jacket', category: 'Clothing', price: 149.99, stock: 15, status: 'Published' },
    { id: 'SKU008', image: 'https://picsum.photos/40/40?random=8', name: 'TypeScript Handbook', category: 'Books', price: 39.99, stock: 0, status: 'Archived' },
    { id: 'SKU009', image: 'https://picsum.photos/40/40?random=9', name: 'Coffee Maker', category: 'Home', price: 89.99, stock: 20, status: 'Published' },
    { id: 'SKU010', image: 'https://picsum.photos/40/40?random=10', name: 'Running Shoes', category: 'Clothing', price: 119.99, stock: 35, status: 'Draft' },
  ];

  filteredProducts = [...this.products];

  // Add Product Form
  showAddForm = false;
  productFormConfig: FormConfig = {
    fields: [
      { type: 'text', name: 'name', label: 'Product Name', required: true, col: 12, validators: [{ type: 'required', message: 'Product name is required' }] },
      { type: 'select', name: 'category', label: 'Category', required: true, col: 6, options: [
        { value: 'Electronics', label: 'Electronics' },
        { value: 'Clothing', label: 'Clothing' },
        { value: 'Books', label: 'Books' },
        { value: 'Home', label: 'Home' },
      ]},
      { type: 'number', name: 'price', label: 'Price', required: true, col: 6, prefix: '$', min: 0, validators: [{ type: 'required', message: 'Price is required' }] },
      { type: 'number', name: 'stock', label: 'Stock Quantity', col: 6, min: 0 },
      { type: 'select', name: 'status', label: 'Status', col: 6, options: [
        { value: 'Published', label: 'Published' },
        { value: 'Draft', label: 'Draft' },
        { value: 'Archived', label: 'Archived' },
      ]},
      { type: 'textarea', name: 'description', label: 'Description', col: 12, rows: 3 },
    ],
    columns: 2,
    submitLabel: 'Add Product',
    cancelLabel: 'Cancel',
    showCancel: true,
  };

  // Stats
  stats = [
    { label: 'Total Products', value: '156', icon: '📦', color: 'primary' },
    { label: 'In Stock', value: '142', icon: '✅', color: 'success' },
    { label: 'Out of Stock', value: '14', icon: '⚠️', color: 'warning' },
    { label: 'Total Revenue', value: '$24,500', icon: '💰', color: 'info' },
  ];

  onSearch(term: string): void {
    this.searchTerm = term;
    if (!term) {
      this.filteredProducts = [...this.products];
    } else {
      const lowerTerm = term.toLowerCase();
      this.filteredProducts = this.products.filter(
        (p) => p.name.toLowerCase().includes(lowerTerm) || p.category.toLowerCase().includes(lowerTerm)
      );
    }
  }

  onTableEvent(event: TableEvent): void {
    if (event.type === 'action') {
      const { action, row } = event.payload;
      switch (action) {
        case 'edit':
          alert(`Edit product: ${row.name}`);
          break;
        case 'duplicate':
          const newProduct = { ...row, id: `SKU${Date.now()}`, name: `${row.name} (Copy)` };
          this.products.push(newProduct);
          this.filteredProducts = [...this.products];
          break;
        case 'delete':
          if (confirm(`Delete ${row.name}?`)) {
            this.products = this.products.filter((p) => p.id !== row.id);
            this.filteredProducts = this.filteredProducts.filter((p) => p.id !== row.id);
          }
          break;
      }
    }
  }

  toggleAddForm(): void {
    this.showAddForm = !this.showAddForm;
  }

  onProductSubmit(values: Record<string, any>): void {
    const newProduct = {
      id: `SKU${Date.now()}`,
      image: `https://picsum.photos/40/40?random=${Date.now()}`,
      name: values['name'],
      category: values['category'],
      price: values['price'],
      stock: values['stock'] || 0,
      status: values['status'] || 'Draft',
    };
    this.products.unshift(newProduct);
    this.filteredProducts = [...this.products];
    this.showAddForm = false;
  }

  onProductCancel(): void {
    this.showAddForm = false;
  }
}
