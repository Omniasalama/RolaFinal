import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Iorders } from '../../core/interface/iorders';
import { Order } from '../../core/service/orders';

@Component({
  selector: 'app-allorders',
  imports: [CommonModule],
  templateUrl: './allorders.html',
  styleUrl: './allorders.css'
})
export class Allorders implements OnInit {
  orders: Iorders[] = [];
  error: string = '';

  constructor(private orderService: Order) {}

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders(): void {
    this.error = '';
    
    this.orderService.getAllOrders().subscribe({
      next: (response) => {
        this.orders = response.data;
      },
      error: (error) => {
        this.error = 'Failed to load orders. Please try again.';
        console.error('Error loading orders:', error);
      }
    });
  }
}
