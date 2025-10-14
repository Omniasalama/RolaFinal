import { Component, OnInit, inject } from '@angular/core';
import { Category, Iproducts } from './../../core/interface/iproducts';
import { Productsservice } from '../../core/service/productsservice';
import { ToastrService } from 'ngx-toastr';
import { RouterLink } from '@angular/router';
import { Cartservice } from '../../core/service/cartservice';


@Component({
  selector: 'app-products',
  imports: [RouterLink ],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements OnInit {
  productList: Iproducts[] = [];
  Categories: Category[] = [];
  private readonly cartService = inject(Cartservice);
  private readonly toast = inject(ToastrService);
  productsLoading: boolean | undefined;
  addToCart: any;
  constructor(private productserv: Productsservice) {}

  ngOnInit(): void {
    this.getProducts();
  }

  getProducts() {
    this.productsLoading = true;
    this.productserv.getProducts().subscribe({
      next: (res: { data: any[] }) => {
        console.log(res);
        this.productList = res.data;
        this.productsLoading = false;
      },
      error: (err: any) => {
        console.log(err);
        this.productsLoading = false;
      },
    });
  }

    addcart(productId: string): void {
    console.log(productId);
    this.cartService.addToCart(productId).subscribe({
      next: (res) => {
        console.log(res);
        if (res.status == 'success') {
          this.toast.success(res.message, '', {
            progressBar: true,
            timeOut: 2000,
          });
        }
      },
    });
  }
}
