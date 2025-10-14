import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Auth } from './auth';
import { environment } from '../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class Cartservice {
  constructor(private http: HttpClient, private Auth: Auth) {}

  UpdateQuantity(productId: string, count: number): Observable<any> {
    return this.http.post(
      environment.baseUrl + `cart/${productId}`,
      {
        count,
      },
      {
        headers: {
          token: this.Auth.getToken()!,
        },
      }
    );
  }
  addToCart(productId: string): Observable<any> {
    return this.http.post(
      environment.baseUrl + 'cart',
      {
        productId,
      },
      {
        headers: {
          token: this.Auth.getToken()!,
        },
      }
    );
  }
  getCart(): Observable<any> {
    return this.http.get(environment.baseUrl + 'cart', {
      headers: {
        token: this.Auth.getToken()!,
      },
    });
  }
  deleteCartItem(productId: string): Observable<any> {
    return this.http.delete(environment.baseUrl + `cart/${productId}`, {
      headers: {
        token: this.Auth.getToken()!,
      },
    });
  }
  clearCart(): Observable<any> {
    return this.http.delete(environment.baseUrl + 'cart', {
      headers: {
        token: this.Auth.getToken()!,
      },
    });
  }
}
