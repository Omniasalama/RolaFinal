import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import {
  FormBuilder,
  FormGroup,
  Validators,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { Auth } from '../../core/service/auth';
import { Order } from '../../core/service/orders';

@Component({
  selector: 'app-orderdetails',
  imports: [ReactiveFormsModule, FormsModule , RouterLink],
  templateUrl: './orderdetails.html',
  styleUrl: './orderdetails.css'
})
export class Orderdetails {
 errmess: string = '';
  cartId: string = '';
  addressForm!: FormGroup; // ✅ Strong typing

  private readonly fb = inject(FormBuilder);
  private readonly orderService = inject(Order);
  private readonly router = inject(Router);
  private readonly activated = inject(ActivatedRoute);
  private readonly authService = inject(Auth);

  constructor() {
    this.cartId = this.activated.snapshot.paramMap.get('cartId')!;
    console.log(this.cartId);
  }

  ngOnInit(): void {
    this.activated.paramMap.subscribe((res) => {
      this.cartId = res.get('cartId')!; 
      console.log('CartId from route:', this.cartId);
    });

    this.initForm();
  }

  private initForm(): void {
    this.addressForm = this.fb.group({
      details: ['', Validators.required],
      phone: ['', Validators.required],
      city: ['', Validators.required],
    });
  }

  submit(): void {
    if (this.addressForm.invalid) {
      this.addressForm.markAllAsTouched(); 
      return;
    }
    this.orderService
      .createOrder(
        this.cartId,
        this.authService.getUserId()!, // 👈 now available
        this.addressForm.value
      )
      .subscribe({
        next: (res) => {
          if (res.status === 'success') {
            open(res.session.url, '_self');
          }
        },
        error: (err) => {
          this.errmess = err.error?.message || 'Something went wrong';
        },
      });
  }
}
