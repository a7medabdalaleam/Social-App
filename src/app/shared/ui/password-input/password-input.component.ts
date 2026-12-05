import { Component, ElementRef, forwardRef, Input, signal, ViewChild } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'app-password-input',
  standalone: true,
  imports: [TranslatePipe],
  templateUrl: './password-input.component.html',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => PasswordInputComponent),
      multi: true,
    },
  ],
})
export class PasswordInputComponent implements ControlValueAccessor {
  @Input() id = '';
  @Input() placeholder = '';
  @Input() autocomplete = 'current-password';
  @Input() label?: string;
  @Input() invalid = false;
  @Input() valid = false;

  @ViewChild('passwordInput') private passwordInput?: ElementRef<HTMLInputElement>;

  readonly visible = signal(false);

  value = '';
  disabled = false;
  onChange: (value: string) => void = () => {};
  onTouched: () => void = () => {};

  writeValue(value: string | null): void {
    this.value = value ?? '';
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  handleInput(value: string): void {
    this.value = value;
    this.onChange(value);
  }

  handleBlur(): void {
    this.onTouched();
  }

  toggleVisibility(): void {
    const input = this.passwordInput?.nativeElement;
    if (!input) return;

    const selectionStart = input.selectionStart;
    const selectionEnd = input.selectionEnd;
    const nextVisible = !this.visible();

    this.visible.set(nextVisible);
    input.type = nextVisible ? 'text' : 'password';
    input.focus();

    if (selectionStart !== null && selectionEnd !== null) {
      input.setSelectionRange(selectionStart, selectionEnd);
    }
  }
}
