import { Component, signal, inject } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '@core/services';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
})
export class Login {
  private authService = inject(AuthService);

  // Define the form structure with validation
  loginForm = new FormGroup({
    username: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    password: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
  });

  // UI State Signal for errors
  error = signal<string | null>(null);

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.error.set('Please fill in all required fields.');
      return;
    }

    this.error.set(null); // Reset error state

    // Extract values safely using getRawValue() because of nonNullable
    const { username, password } = this.loginForm.getRawValue();

    const success = this.authService.login(username, password);

    if (!success) {
      this.error.set('Invalid credentials. Please try again.');
      // Reset only the password field on failure
      this.loginForm.controls.password.reset();
    }
  }
}
