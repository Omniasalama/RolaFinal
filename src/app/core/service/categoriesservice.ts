import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class Categoriesservice {
      constructor(private http: HttpClient) {}
  getCategories(): Observable<any> {
    return this.http.get(environment.baseUrl + 'categories');
  }
  getSpecificCategories(id: string): Observable<any> {
    return this.http.get(environment.baseUrl + `subcategories/+${id} `);
  }
}
