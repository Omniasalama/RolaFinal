import { Categoriesservice } from './../../core/service/categoriesservice';
import { Category, Iproducts } from './../../core/interface/iproducts';
import { Component, inject, OnInit } from '@angular/core';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { Productsservice } from '../../core/service/productsservice';
import { Categories } from '../categories/categories';
import { RouterLink } from '@angular/router';
import { Cartservice } from '../../core/service/cartservice';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-home',
  imports: [CarouselModule, RouterLink],
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
})
export class Home implements OnInit {
  productList: Iproducts[] = [];
  Categories: Category[] = [];
  private readonly cartService = inject(Cartservice);
  private readonly toast = inject(ToastrService);

  customMainSlider: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: true,
    dots: false,
    navSpeed: 500,
    navText: [
      '<i class="fa-regular fa-circle-left"></i>',
      '<i class="fa-regular fa-circle-right"></i>',
    ],
    responsive: {
      0: {
        items: 1,
      },
      400: {
        items: 2,
      },
      740: {
        items: 3,
      },
      940: {
        items: 4,
      },
    },
    nav: true,
  };
  addToCart: any;
  Categoriesservice: any;
  constructor(
    private productserv: Productsservice,
    private CategoryServ: Categoriesservice
  ) {}

  ProductsComponent: boolean | undefined;
  productsLoading: boolean | undefined;
  categoriesLoading: boolean | undefined;
  slidesStore: any;
  ngOnInit(): void {
    this.getProducts();
    this.getCategories();
  }
  getProducts() {
    this.ProductsComponent = true;
    this.productserv.getProducts().subscribe({
      next: (res: { data: any[] }) => {
        console.log(res);
        this.productList = res.data;
        this.ProductsComponent = false;
      },
      error: (err: any) => {
        console.log(err);
        this.productsLoading = false;
      },
    });
  }
  getCategories() {
    this.categoriesLoading = true;
    this.CategoryServ.getCategories().subscribe({
      next: (res: { data: Category[] }) => {
        console.log(res);
        this.Categories = res.data;
        this.categoriesLoading = false;
      },
      error: (err: any) => {
        console.log(err);
        this.categoriesLoading = false;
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
