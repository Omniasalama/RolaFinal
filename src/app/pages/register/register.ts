import { Auth } from './../../core/service/auth';
import { Component } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, Validators, ɵInternalFormsSharedModule, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [RouterLink, ɵInternalFormsSharedModule, ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  [x: string]: any;
  errormessage: string = '';
  constructor(private Auth: Auth, private Router: Router) {}
  registerForm: FormGroup = new FormGroup(
    {
      name: new FormControl('', [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(10),
      ]),
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', [
        Validators.required,
        Validators.minLength(6),
      ]),
      rePassword: new FormControl(''),
      phone: new FormControl('', [
        Validators.required,
        Validators.pattern(/^01[0-2,5]{1}[0-9]{8}$/),
      ]),
    },
    this.confirmPassword
  );

  submit() {
    this.registerForm.markAllAsTouched();
    if (this.registerForm.invalid) {
      return;
    }
    this.Auth.register(this.registerForm.value).subscribe({
      next: (res) => {
        console.log(res);
        this.Router.navigate(['/login']);
      },
      error: (err) => {
        console.log(err);
        this.errormessage = err.error.message;
      },
    });
    this.registerForm.markAllAsTouched();
  }
  confirmPassword(form: AbstractControl) {
    let password = form.get('password')?.value;
    let rePassword = form.get('rePassword')?.value;
    if (password == rePassword) {
      return null;
    } else {
      return { misMatch: true };
    }
  }
}
