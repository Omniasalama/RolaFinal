import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { Cartservice } from '../../core/service/cartservice';
import { Productsservice } from '../../core/service/productsservice';
import { Iproducts } from '../../core/interface/iproducts';
import { error } from 'console';

@Component({
  selector: 'app-details',
  imports: [CommonModule],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details implements OnInit {

  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly productService = inject(Productsservice);
  private readonly cartService = inject(Cartservice);
  private readonly toast = inject(ToastrService);
  productDetails: Iproducts | null = null;
  id!: string;
  currentImageIndex = 0;


  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe({
      next: (params) => {
        const productId = params.get('id');
        if (productId) {
          this.id = productId;
          this.getProductById(this.id);
        }
      },
      error: (err) => {
        console.error('Error fetching route params', err);
      },
    });
  }

  getProductById(id: string) {
    this.productService.getSpecificProduct(id).subscribe({
      next:(res)=>{
        console.log(res);
        this.productDetails=res.data;
        this.currentImageIndex=0;
      },
      error:(error)=>{
        console.log('the error happend because of :' +error);
      }
    })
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
      }
    })
  }

  previousImage(){
    if(this.currentImageIndex>0){
      this.currentImageIndex--;
    }
  }

    followingImage(){
  if (this.productDetails?.images && this.currentImageIndex < this.productDetails.images.length - 1) {
      this.currentImageIndex--;
    }
  }
}
