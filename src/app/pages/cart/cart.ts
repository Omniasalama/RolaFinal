import { Cartservice } from './../../core/service/cartservice';
import { Product, Product2 } from './../../core/interface/icart';

import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Icart } from '../../core/interface/icart';

@Component({
  selector: 'app-cart',
  imports: [RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart implements OnInit {
  cartInter: Icart = { products: [], totalCartPrice: 0 };
  private readonly cartServ = inject(Cartservice);
  private readonly toast = inject(ToastrService);

  totalCartPrice: number = 0;
  totalCartItems: number = 0;
  cartId!: string;

  ngOnInit(): void {
    this.getCart();
  }

  getCart() {
    this.cartServ.getCart().subscribe({
      next: (res) => {
        console.log('Cart API response:', res);

        this.cartInter = res.data; 
        this.cartId = res.cartId;
        this.totalCartItems = res.numOfCartItems;
        this.totalCartPrice = res.data.totalCartPrice; 
      },
      error: (err) => {
        console.error('Error loading cart:', err);
      },
    });
  }

    removeProduct(productId: string) {
    this.cartServ.deleteCartItem(productId).subscribe({
      next: (res) => {
        this.cartInter = res.data;
        this.totalCartItems = res.numOfCartItems;
        this.totalCartPrice = res.data.totalCartPrice; 
      },
      error: (err) => {
        console.error('Error removing product:', err);
      },
    });
  }

  changeQuantity(productId: string, count: number) {
    this.cartServ.UpdateQuantity(productId, count).subscribe({
      next: (res) => {
        this.cartInter = res.data;
        this.totalCartItems = res.numOfCartItems;
        this.totalCartPrice = res.data.totalCartPrice; 
        this.toast.success('Quantity updated', '', {
          progressBar: true,
          timeOut: 2000,
        });
      },
      error: (err) => {
        console.error('Error updating quantity:', err);
      },
    });
  }


  clearCart() {
    this.cartServ.clearCart().subscribe({
      next: (res) => {
        console.log(res);
        if (res.message == 'success') {
          this.getCart();
        }
      },
    });
  }
}
