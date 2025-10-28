import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthProviders } from '../../core/auth/domain/providers';
import { AuthUseCase } from '../../core/auth/domain/use-case';
import { IAuth } from '../../core/auth/domain/interfaces';


@Component({
  selector: 'app-ui-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss', 
  providers: AuthProviders
})
export class UILoginComponent implements OnInit {
  public loginForm!: FormGroup;
  public isLoading = signal(false);
  public errorMessage = signal('');
  public showPassword = signal(false);

  constructor(
    private fb: FormBuilder,
    private authService: AuthUseCase,
    private router: Router
  ) {}

  ngOnInit(): void {
    // if (this.authService.isAuthenticated()) {
    //   this.redirectUser();
    //   return;
    // }

    this.createForm();
  }

  private createForm(): void {
    this.loginForm = this.fb.group({
      username: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      rememberMe: [false]
    });
  }

  onSubmit(): void {
    if (this.loginForm.valid) {
      this.isLoading.set(true);
      this.errorMessage.set('');

      const credentials: IAuth.LoginRequest = {
        email: this.loginForm.value.username,
        password: this.loginForm.value.password,
      };

      this.authService.login(credentials).subscribe({
        next: (response) => {
          this.isLoading.set(false);
          this.redirectUser();
        },
        error: (error) => {
          this.isLoading.set(false);
          this.errorMessage.set(error.message || 'Login failed. Please try again.');
        }
      });
    } else {
      this.loginForm.markAllAsTouched();
    }
  }

  private redirectUser(): void {
    const user = this.authService.getCurrentUser();
    this.router.navigate(['/ui/dashboard']);
  }

  togglePasswordVisibility(): void {
    this.showPassword.set(!this.showPassword());
  }

  // Getters for form validation
  get usernameError(): string {
    const control = this.loginForm.get('username');
    if (control?.errors && control.touched) {
      if (control.errors['required']) return 'Username is required';
      if (control.errors['email']) return 'Please enter a valid email';
    }
    return '';
  }

  get passwordError(): string {
    const control = this.loginForm.get('password');
    if (control?.errors && control.touched) {
      if (control.errors['required']) return 'Password is required';
      if (control.errors['minlength']) return 'Password must be at least 6 characters';
    }
    return '';
  }
}
