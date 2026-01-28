import { Component, Input, Output, EventEmitter, forwardRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormsModule,
  ReactiveFormsModule,
  ControlValueAccessor,
  NG_VALUE_ACCESSOR,
} from '@angular/forms';

export type InputType =
  | 'text'
  | 'email'
  | 'password'
  | 'number'
  | 'tel'
  | 'url'
  | 'textarea'
  | 'select'
  | 'multiselect'
  | 'checkbox'
  | 'radio'
  | 'switch'
  | 'date'
  | 'time'
  | 'datetime'
  | 'color'
  | 'range';

export interface InputOption {
  value: any;
  label: string;
  disabled?: boolean;
}

export interface InputConfig {
  type: InputType;
  name: string;
  label?: string;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  readonly?: boolean;
  hint?: string;
  errorMessage?: string;
  options?: InputOption[];
  min?: number | string;
  max?: number | string;
  step?: number;
  rows?: number;
  maxLength?: number;
  pattern?: string;
  icon?: string;
  prefix?: string;
  suffix?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'outlined' | 'filled' | 'underlined';
}

@Component({
  selector: 'lib-input',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './dynamic-input.component.html',
  styleUrl: './dynamic-input.component.scss',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => DynamicInputComponent),
      multi: true,
    },
  ],
})
export class DynamicInputComponent implements ControlValueAccessor {
  @Input() config: InputConfig = { type: 'text', name: '' };
  @Input() error = false;
  @Output() valueChange = new EventEmitter<any>();
  @Output() blur = new EventEmitter<void>();
  @Output() focus = new EventEmitter<void>();

  value: any = '';
  isFocused = false;
  showPassword = false;

  private onChange: (value: any) => void = () => {};
  private onTouched: () => void = () => {};

  writeValue(value: any): void {
    this.value = value ?? (this.config.type === 'checkbox' || this.config.type === 'switch' ? false : '');
  }

  registerOnChange(fn: (value: any) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.config = { ...this.config, disabled: isDisabled };
  }

  onValueChange(value: any): void {
    this.value = value;
    this.onChange(value);
    this.valueChange.emit(value);
  }

  onInputFocus(): void {
    this.isFocused = true;
    this.focus.emit();
  }

  onInputBlur(): void {
    this.isFocused = false;
    this.onTouched();
    this.blur.emit();
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  onCheckboxChange(event: Event): void {
    const checked = (event.target as HTMLInputElement).checked;
    this.onValueChange(checked);
  }

  onRadioChange(option: InputOption): void {
    this.onValueChange(option.value);
  }

  onMultiselectChange(option: InputOption, event: Event): void {
    const checked = (event.target as HTMLInputElement).checked;
    let values = Array.isArray(this.value) ? [...this.value] : [];

    if (checked) {
      values.push(option.value);
    } else {
      values = values.filter((v) => v !== option.value);
    }

    this.onValueChange(values);
  }

  isOptionSelected(option: InputOption): boolean {
    if (Array.isArray(this.value)) {
      return this.value.includes(option.value);
    }
    return this.value === option.value;
  }

  getInputType(): string {
    if (this.config.type === 'password' && this.showPassword) {
      return 'text';
    }
    if (['text', 'email', 'password', 'number', 'tel', 'url', 'date', 'time', 'datetime', 'color', 'range'].includes(this.config.type)) {
      return this.config.type === 'datetime' ? 'datetime-local' : this.config.type;
    }
    return 'text';
  }
}
