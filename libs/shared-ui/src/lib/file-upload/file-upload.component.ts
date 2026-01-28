import { Component, Input, Output, EventEmitter, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface FileUploadConfig {
  accept?: string;
  multiple?: boolean;
  maxSize?: number; // in MB
  maxFiles?: number;
  showPreview?: boolean;
  previewType?: 'list' | 'grid';
  dropzone?: boolean;
  disabled?: boolean;
  label?: string;
  hint?: string;
  errorMessage?: string;
}

export interface UploadedFile {
  file: File;
  name: string;
  size: number;
  type: string;
  preview?: string;
  progress?: number;
  status?: 'pending' | 'uploading' | 'success' | 'error';
  error?: string;
}

@Component({
  selector: 'lib-file-upload',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './file-upload.component.html',
  styleUrl: './file-upload.component.scss',
})
export class FileUploadComponent {
  @Input() config: FileUploadConfig = {};
  @Output() filesChange = new EventEmitter<UploadedFile[]>();
  @Output() fileRemove = new EventEmitter<UploadedFile>();
  @Output() uploadStart = new EventEmitter<UploadedFile[]>();

  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;

  files: UploadedFile[] = [];
  isDragging = false;
  error = '';

  get acceptTypes(): string {
    return this.config.accept || '*/*';
  }

  get maxSizeBytes(): number {
    return (this.config.maxSize || 10) * 1024 * 1024;
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    if (!this.config.disabled) {
      this.isDragging = true;
    }
  }

  onDragLeave(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = false;
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = false;

    if (this.config.disabled) return;

    const droppedFiles = event.dataTransfer?.files;
    if (droppedFiles) {
      this.handleFiles(droppedFiles);
    }
  }

  onFileSelect(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files) {
      this.handleFiles(input.files);
    }
    input.value = '';
  }

  triggerFileInput(): void {
    if (!this.config.disabled) {
      this.fileInput.nativeElement.click();
    }
  }

  handleFiles(fileList: FileList): void {
    this.error = '';
    const newFiles: UploadedFile[] = [];

    const maxFiles = this.config.maxFiles || Infinity;
    const remainingSlots = maxFiles - this.files.length;

    if (remainingSlots <= 0) {
      this.error = `Maximum ${maxFiles} files allowed`;
      return;
    }

    const filesToProcess = Math.min(fileList.length, remainingSlots);

    for (let i = 0; i < filesToProcess; i++) {
      const file = fileList[i];

      // Validate file type
      if (this.config.accept && !this.isValidType(file)) {
        this.error = `Invalid file type. Accepted: ${this.config.accept}`;
        continue;
      }

      // Validate file size
      if (file.size > this.maxSizeBytes) {
        this.error = `File too large. Max size: ${this.config.maxSize || 10}MB`;
        continue;
      }

      const uploadedFile: UploadedFile = {
        file,
        name: file.name,
        size: file.size,
        type: file.type,
        status: 'pending',
        progress: 0,
      };

      // Generate preview for images
      if (this.config.showPreview && file.type.startsWith('image/')) {
        this.generatePreview(uploadedFile);
      }

      newFiles.push(uploadedFile);
    }

    if (this.config.multiple) {
      this.files = [...this.files, ...newFiles];
    } else {
      this.files = newFiles.slice(0, 1);
    }

    this.filesChange.emit(this.files);
  }

  isValidType(file: File): boolean {
    if (!this.config.accept) return true;

    const acceptedTypes = this.config.accept.split(',').map((t) => t.trim());

    return acceptedTypes.some((type) => {
      if (type.startsWith('.')) {
        return file.name.toLowerCase().endsWith(type.toLowerCase());
      }
      if (type.endsWith('/*')) {
        const category = type.split('/')[0];
        return file.type.startsWith(category + '/');
      }
      return file.type === type;
    });
  }

  generatePreview(uploadedFile: UploadedFile): void {
    const reader = new FileReader();
    reader.onload = (e) => {
      uploadedFile.preview = e.target?.result as string;
    };
    reader.readAsDataURL(uploadedFile.file);
  }

  removeFile(file: UploadedFile, event: Event): void {
    event.stopPropagation();
    this.files = this.files.filter((f) => f !== file);
    this.filesChange.emit(this.files);
    this.fileRemove.emit(file);
    this.error = '';
  }

  formatSize(bytes: number): string {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }

  getFileIcon(type: string): string {
    if (type.startsWith('image/')) return '🖼️';
    if (type.startsWith('video/')) return '🎬';
    if (type.startsWith('audio/')) return '🎵';
    if (type.includes('pdf')) return '📄';
    if (type.includes('word') || type.includes('document')) return '📝';
    if (type.includes('excel') || type.includes('spreadsheet')) return '📊';
    if (type.includes('powerpoint') || type.includes('presentation')) return '📽️';
    if (type.includes('zip') || type.includes('rar') || type.includes('archive')) return '📦';
    return '📎';
  }

  clearAll(): void {
    this.files = [];
    this.filesChange.emit(this.files);
    this.error = '';
  }

  startUpload(): void {
    this.uploadStart.emit(this.files);
  }
}
