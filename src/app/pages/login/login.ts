import { Component } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { passwordValidator } from '../../shared/validators/password.validator';
import { AuthService } from '../../core/services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class LoginComponent {
  loginForm;

  constructor(private fb: FormBuilder,private auth: AuthService, private router: Router) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, passwordValidator]],
      rememberMe: [false]
    });
  }

  onSubmit() {
  if (this.loginForm.valid) {
    this.auth.login(this.loginForm.value).subscribe({
      next: () => {
        console.log('LOGGED IN WITH FAKE API');
        this.router.navigate(['/services']);
      },
      error: () => {
        alert('Login failed. Incearca din nou.');
      }
    });
  } else {
    this.loginForm.markAllAsTouched();
  }
}
}