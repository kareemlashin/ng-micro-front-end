import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  TableComponent,
  TableConfig,
  TableEvent,
  DynamicFormComponent,
  FormConfig,
  FileUploadComponent,
  FileUploadConfig,
  UploadedFile,
} from '@shared-ui';

@Component({
  standalone: true,
  imports: [CommonModule, TableComponent, DynamicFormComponent, FileUploadComponent],
  selector: 'app-dashboard-entry',
  templateUrl: './entry.html',
  styleUrl: './entry.scss',
})
export class RemoteEntry {
  activeTab = 'table';

  // Table Configuration
  tableConfig: TableConfig = {
    columns: [
      { key: 'id', label: 'ID', sortable: true, width: '80px' },
      { key: 'avatar', label: 'Avatar', type: 'image', width: '60px' },
      { key: 'name', label: 'Name', sortable: true },
      { key: 'email', label: 'Email', sortable: true },
      { key: 'role', label: 'Role', type: 'badge', badgeColors: { Admin: 'primary', User: 'info', Guest: 'default' } },
      { key: 'status', label: 'Status', type: 'badge', badgeColors: { Active: 'success', Inactive: 'danger', Pending: 'warning' } },
      { key: 'createdAt', label: 'Created', type: 'date', sortable: true },
      {
        key: 'actions',
        label: 'Actions',
        type: 'actions',
        align: 'center',
        actions: [
          { icon: '👁️', label: 'View', action: 'view', color: 'info' },
          { icon: '✏️', label: 'Edit', action: 'edit', color: 'primary' },
          { icon: '🗑️', label: 'Delete', action: 'delete', color: 'danger' },
        ],
      },
    ],
    paginated: true,
    pageSize: 5,
    pageSizeOptions: [5, 10, 25, 50],
    searchable: true,
    searchPlaceholder: 'Search users...',
    selectable: true,
    striped: true,
    hoverable: true,
  };

  tableData = [
    { id: 1, avatar: 'https://i.pravatar.cc/40?img=1', name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'Active', createdAt: '2024-01-15' },
    { id: 2, avatar: 'https://i.pravatar.cc/40?img=2', name: 'Jane Smith', email: 'jane@example.com', role: 'User', status: 'Active', createdAt: '2024-01-20' },
    { id: 3, avatar: 'https://i.pravatar.cc/40?img=3', name: 'Bob Wilson', email: 'bob@example.com', role: 'User', status: 'Inactive', createdAt: '2024-02-01' },
    { id: 4, avatar: 'https://i.pravatar.cc/40?img=4', name: 'Alice Brown', email: 'alice@example.com', role: 'Guest', status: 'Pending', createdAt: '2024-02-10' },
    { id: 5, avatar: 'https://i.pravatar.cc/40?img=5', name: 'Charlie Davis', email: 'charlie@example.com', role: 'User', status: 'Active', createdAt: '2024-02-15' },
    { id: 6, avatar: 'https://i.pravatar.cc/40?img=6', name: 'Diana Evans', email: 'diana@example.com', role: 'Admin', status: 'Active', createdAt: '2024-02-20' },
    { id: 7, avatar: 'https://i.pravatar.cc/40?img=7', name: 'Edward Foster', email: 'edward@example.com', role: 'User', status: 'Inactive', createdAt: '2024-03-01' },
    { id: 8, avatar: 'https://i.pravatar.cc/40?img=8', name: 'Fiona Green', email: 'fiona@example.com', role: 'Guest', status: 'Active', createdAt: '2024-03-05' },
    { id: 9, avatar: 'https://i.pravatar.cc/40?img=9', name: 'George Harris', email: 'george@example.com', role: 'User', status: 'Pending', createdAt: '2024-03-10' },
    { id: 10, avatar: 'https://i.pravatar.cc/40?img=10', name: 'Helen Irving', email: 'helen@example.com', role: 'Admin', status: 'Active', createdAt: '2024-03-15' },
  ];

  // Form Configuration
  formConfig: FormConfig = {
    fields: [
      {
        type: 'text',
        name: 'firstName',
        label: 'First Name',
        placeholder: 'Enter first name',
        required: true,
        icon: '👤',
        col: 6,
        validators: [
          { type: 'required', message: 'First name is required' },
          { type: 'minLength', value: 2, message: 'Minimum 2 characters' },
        ],
      },
      {
        type: 'text',
        name: 'lastName',
        label: 'Last Name',
        placeholder: 'Enter last name',
        required: true,
        col: 6,
        validators: [{ type: 'required', message: 'Last name is required' }],
      },
      {
        type: 'email',
        name: 'email',
        label: 'Email Address',
        placeholder: 'Enter email',
        required: true,
        icon: '📧',
        col: 6,
        validators: [
          { type: 'required', message: 'Email is required' },
          { type: 'email', message: 'Invalid email format' },
        ],
      },
      {
        type: 'tel',
        name: 'phone',
        label: 'Phone Number',
        placeholder: '+1 (555) 000-0000',
        icon: '📱',
        col: 6,
      },
      {
        type: 'password',
        name: 'password',
        label: 'Password',
        placeholder: 'Enter password',
        required: true,
        col: 6,
        validators: [
          { type: 'required', message: 'Password is required' },
          { type: 'minLength', value: 8, message: 'Minimum 8 characters' },
        ],
      },
      {
        type: 'password',
        name: 'confirmPassword',
        label: 'Confirm Password',
        placeholder: 'Confirm password',
        required: true,
        col: 6,
      },
      {
        type: 'select',
        name: 'role',
        label: 'Role',
        placeholder: 'Select a role',
        required: true,
        col: 6,
        options: [
          { value: 'admin', label: 'Administrator' },
          { value: 'manager', label: 'Manager' },
          { value: 'user', label: 'User' },
          { value: 'guest', label: 'Guest' },
        ],
      },
      {
        type: 'select',
        name: 'department',
        label: 'Department',
        placeholder: 'Select department',
        col: 6,
        options: [
          { value: 'engineering', label: 'Engineering' },
          { value: 'design', label: 'Design' },
          { value: 'marketing', label: 'Marketing' },
          { value: 'sales', label: 'Sales' },
          { value: 'hr', label: 'Human Resources' },
        ],
      },
      {
        type: 'date',
        name: 'birthDate',
        label: 'Birth Date',
        col: 6,
      },
      {
        type: 'number',
        name: 'salary',
        label: 'Salary',
        placeholder: '0.00',
        prefix: '$',
        col: 6,
        min: 0,
      },
      {
        type: 'textarea',
        name: 'bio',
        label: 'Biography',
        placeholder: 'Tell us about yourself...',
        rows: 4,
        maxLength: 500,
        col: 12,
      },
      {
        type: 'multiselect',
        name: 'skills',
        label: 'Skills',
        col: 12,
        options: [
          { value: 'javascript', label: 'JavaScript' },
          { value: 'typescript', label: 'TypeScript' },
          { value: 'angular', label: 'Angular' },
          { value: 'react', label: 'React' },
          { value: 'vue', label: 'Vue.js' },
          { value: 'nodejs', label: 'Node.js' },
        ],
      },
      {
        type: 'radio',
        name: 'experience',
        label: 'Experience Level',
        col: 6,
        options: [
          { value: 'junior', label: 'Junior (0-2 years)' },
          { value: 'mid', label: 'Mid-level (2-5 years)' },
          { value: 'senior', label: 'Senior (5+ years)' },
        ],
      },
      {
        type: 'range',
        name: 'satisfaction',
        label: 'Job Satisfaction',
        min: 0,
        max: 100,
        col: 6,
        hint: 'Rate from 0 to 100',
      },
      {
        type: 'switch',
        name: 'notifications',
        label: 'Enable email notifications',
        col: 6,
      },
      {
        type: 'checkbox',
        name: 'terms',
        label: 'I agree to the terms and conditions',
        required: true,
        col: 6,
        validators: [{ type: 'required', message: 'You must accept the terms' }],
      },
    ],
    columns: 2,
    submitLabel: 'Create User',
    cancelLabel: 'Reset',
    showCancel: true,
  };

  // File Upload Configuration
  fileUploadConfig: FileUploadConfig = {
    accept: 'image/*,.pdf,.doc,.docx',
    multiple: true,
    maxSize: 10,
    maxFiles: 5,
    showPreview: true,
    previewType: 'list',
    dropzone: true,
    label: 'Upload Documents',
    hint: 'Supported formats: Images, PDF, Word documents',
  };

  uploadedFiles: UploadedFile[] = [];

  // Event Handlers
  onTableEvent(event: TableEvent): void {
    console.log('Table Event:', event);
    if (event.type === 'action') {
      const { action, row } = event.payload;
      switch (action) {
        case 'view':
          alert(`Viewing: ${row.name}`);
          break;
        case 'edit':
          alert(`Editing: ${row.name}`);
          break;
        case 'delete':
          if (confirm(`Delete ${row.name}?`)) {
            this.tableData = this.tableData.filter((item) => item.id !== row.id);
          }
          break;
      }
    }
  }

  onFormSubmit(values: Record<string, any>): void {
    console.log('Form Submitted:', values);
    alert('Form submitted successfully!\n\n' + JSON.stringify(values, null, 2));
  }

  onFormCancel(): void {
    console.log('Form Cancelled');
  }

  onFilesChange(files: UploadedFile[]): void {
    this.uploadedFiles = files;
    console.log('Files Changed:', files);
  }

  onUploadStart(files: UploadedFile[]): void {
    console.log('Upload Started:', files);
    // Simulate upload progress
    files.forEach((file, index) => {
      file.status = 'uploading';
      let progress = 0;
      const interval = setInterval(() => {
        progress += 10;
        file.progress = progress;
        if (progress >= 100) {
          clearInterval(interval);
          file.status = 'success';
        }
      }, 200 * (index + 1));
    });
  }

  setActiveTab(tab: string): void {
    this.activeTab = tab;
  }

  getUploadedCount(): number {
    return this.uploadedFiles.filter((f) => f.status === 'success').length;
  }

  getUploadingCount(): number {
    return this.uploadedFiles.filter((f) => f.status === 'uploading').length;
  }
}
