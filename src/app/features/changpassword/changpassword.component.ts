import { Component, inject } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../core/auth/services/auth.service';
import { Router } from '@angular/router';
import { PasswordInputComponent } from '../../shared/ui/password-input/password-input.component';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-changpassword',
  imports: [ReactiveFormsModule, PasswordInputComponent, TranslatePipe],
  templateUrl: './changpassword.component.html',
  styleUrl: './changpassword.component.css',
})
export class ChangpasswordComponent {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  changeForm = this.fb.group(
    {
      password: [
        '',
        [
          Validators.required,
          Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/),
        ],
      ],
      newPassword: [
        '',
        [
          Validators.required,
          Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/),
        ],
      ],
      rePassword: ['', Validators.required],
    },
    { validators: [this.confirmPassword, this.CurrnetError] },
  );

  confirmPassword(group: AbstractControl) {
    return group.get('newPassword')?.value === group.get('rePassword')?.value
      ? null
      : { mismatch: true };
  }

  CurrnetError(group: AbstractControl) {
    return group.get('password')?.value !== group.get('newPassword')?.value
      ? null
      : { misError: true };
  }

  SendForm() {
    const { rePassword, ...playload } = this.changeForm.getRawValue();
    if (this.changeForm.valid) {
      this.authService.changePassword(playload).subscribe({
        next: (res) => {
          if (res.success) {
            localStorage.removeItem('token');
            this.router.navigate(['/login']);
          }
        },
      });
    } else {
      this.changeForm.markAllAsTouched();
    }
  }
}
