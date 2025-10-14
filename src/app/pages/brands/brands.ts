import { Component } from '@angular/core';
import { Brand } from '../../core/interface/iproducts';
import { Productsservice } from '../../core/service/productsservice';

@Component({
  selector: 'app-brands',
  imports: [],
  templateUrl: './brands.html',
  styleUrl: './brands.css'
})
export class Brands {
allBrands:Brand[]=[]
  
  constructor(private AllBrands: Productsservice) {}
  ngOnInit(): void {
    this.getAllBrands();
  }
  getAllBrands() {
    this.AllBrands.getBrands().subscribe({
    next: (res) => {
        console.log(res);
        this.allBrands=res.data
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
