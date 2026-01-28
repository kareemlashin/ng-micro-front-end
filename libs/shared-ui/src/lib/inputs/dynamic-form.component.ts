import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DynamicInputComponent, InputConfig } from './dynamic-input.component';

export interface FormField extends InputConfig {
  value?: any;
  validators?: FormValidator[];
  col?: number; // Grid column span (1-12)
}

export interface FormValidator {
  type: 'required' | 'email' | 'minLength' | 'maxLength' | 'pattern' | 'min' | 'max' | 'custom';
  value?: any;
  message: string;
  validator?: (value: any) => boolean;
}

export interface FormConfig {
  fields: FormField[];
  submitLabel?: string;
  cancelLabel?: string;
  showCancel?: boolean;
  layout?: 'vertical' | 'horizontal' | 'inline';
  columns?: number;
}

@Component({
  selector: 'lib-dynamic-form',
  standalone: true,
  imports: [CommonModule, FormsModule, DynamicInputComponent],
  templateUrl: './dynamic-form.component.html',
  styleUrl: './dynamic-form.component.scss',
})
export class DynamicFormComponent {
  @Input() config: FormConfig = { fields: [] };
  @Output() formSubmit = new EventEmitter<Record<string, any>>();
  @Output() formCancel = new EventEmitter<void>();
  @Output() valueChange = new EventEmitter<Record<string, any>>();

  formValues: Record<string, any> = {};
  fieldErrors: Record<string, string> = {};
  isSubmitting = false;

  ngOnInit(): void {
    this.initializeValues();
  }

  ngOnChanges(): void {
    this.initializeValues();
  }

  private initializeValues(): void {
    this.config.fields.forEach((field) => {
      if (field.value !== undefined) {
        this.formValues[field.name] = field.value;
      } else if (this.formValues[field.name] === undefined) {
        this.formValues[field.name] = this.getDefaultValue(field);
      }
    });
  }

  private getDefaultValue(field: FormField): any {
    switch (field.type) {
      case 'checkbox':
      case 'switch':
        return false;
      case 'multiselect':
        return [];
      case 'number':
      case 'range':
        return field.min ?? 0;
      default:
        return '';
    }
  }

  onFieldChange(field: FormField, value: any): void {
    this.formValues[field.name] = value;
    this.validateField(field);
    this.valueChange.emit(this.formValues);
  }

  validateField(field: FormField): boolean {
    const value = this.formValues[field.name];
    this.fieldErrors[field.name] = '';

    if (!field.validators) return true;

    for (const validator of field.validators) {
      const isValid = this.checkValidator(value, validator);
      if (!isValid) {
        this.fieldErrors[field.name] = validator.message;
        return false;
      }
    }

    return true;
  }

  private checkValidator(value: any, validator: FormValidator): boolean {
    switch (validator.type) {
      case 'required':
        if (Array.isArray(value)) return value.length > 0;
        return value !== null && value !== undefined && value !== '';

      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return !value || emailRegex.test(value);

      case 'minLength':
        return !value || value.length >= validator.value;

      case 'maxLength':
        return !value || value.length <= validator.value;

      case 'pattern':
        const regex = new RegExp(validator.value);
        return !value || regex.test(value);

      case 'min':
        return value === '' || value === null || Number(value) >= validator.value;

      case 'max':
        return value === '' || value === null || Number(value) <= validator.value;

      case 'custom':
        return validator.validator ? validator.validator(value) : true;

      default:
        return true;
    }
  }

  validateForm(): boolean {
    let isValid = true;
    this.config.fields.forEach((field) => {
      if (!this.validateField(field)) {
        isValid = false;
      }
    });
    return isValid;
  }

  onSubmit(): void {
    if (this.validateForm()) {
      this.isSubmitting = true;
      this.formSubmit.emit(this.formValues);
      setTimeout(() => (this.isSubmitting = false), 500);
    }
  }

  onCancel(): void {
    this.formCancel.emit();
  }

  hasError(fieldName: string): boolean {
    return !!this.fieldErrors[fieldName];
  }

  getFieldStyle(field: FormField): Record<string, string> {
    const col = field.col || 12;
    return {
      'grid-column': `span ${col}`,
    };
  }
}
