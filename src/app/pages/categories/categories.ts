import { Component, OnInit } from '@angular/core';
import { Icategories } from '../../core/interface/icategories';
import { Categoriesservice } from '../../core/service/categoriesservice';

@Component({
  selector: 'app-categories',
  imports: [],
  templateUrl: './categories.html',
  styleUrl: './categories.css',
})
export class Categories implements OnInit {
  allCat: Icategories[] = [];
  constructor(private CatService: Categoriesservice) {}
  ngOnInit(): void {
    this.getAllBrands();
  }
  getAllBrands() {
    this.CatService.getCategories().subscribe({
      next: (res) => {
        console.log(res);
        this.allCat = res.data;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
