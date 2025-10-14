import { Routes } from '@angular/router';
import { AuthLayout } from './layouts/auth-layout/auth-layout';
import { BlankLayout } from './layouts/blank-layout/blank-layout';
import { authguardGuard } from './core/guard/authguard-guard';
import { loggedguardGuard } from './core/guard/loggedguard-guard';
export const routes: Routes = [
  {
    path: '',
    component: AuthLayout,
    canActivate: [loggedguardGuard],
    title: 'auth',
    children: [
      { path: '', redirectTo: 'login', pathMatch: 'full' },
      {
        path: 'login',
        loadComponent: () => import('./pages/login/login').then((c) => c.Login),
        title: 'Login',
      },
      {
        path: 'register',
        loadComponent: () =>
          import('./pages/register/register').then((c) => c.Register),
        title: 'Register',
      },
    ],
  },
  {
    path: '',
    component: BlankLayout,
    canActivate: [authguardGuard],
    title: 'blank',
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      {
        path: 'home',
        loadComponent: () => import('./pages/home/home').then((c) => c.Home),
        title: 'Home',
      },
      {
        path: 'cart',
        loadComponent: () => import('./pages/cart/cart').then((c) => c.Cart),
        title: 'Cart',
      },
      {
        path: 'products',
        loadComponent: () =>
          import('./pages/products/products').then((c) => c.Products),
        title: 'All Products',
      },
      {
        path: 'brands',
        loadComponent: () =>
          import('./pages/brands/brands').then((c) => c.Brands),
        title: 'Brands',
      },
      {
        path: 'categories',
        loadComponent: () =>
          import('./pages/categories/categories').then((c) => c.Categories),
        title: 'Categories',
      },
      {
        path: 'cart',
        loadComponent: () => import('./pages/cart/cart').then((c) => c.Cart),
        title: 'Cart',
      },

      {
        path: 'checkout',
        loadComponent: () =>
          import('./pages/checkout/checkout').then((c) => c.Checkout),
        title: 'Checkout',
      },
      {
        path: 'details/:id',
        loadComponent: () =>
          import('./pages/details/details').then((c) => c.Details),
        title: 'Details',
      },
      {
        path: 'orderdetails/:cartId',
        loadComponent: () =>
          import('./pages/orderdetails/orderdetails').then(
            (c) => c.Orderdetails
          ),
        title: 'Order Details',
      },
      {
        path: 'allorders',
        loadComponent: () =>
          import('./pages/allorders/allorders').then((c) => c.Allorders),
        title: 'All Orders',
      },
      {
        path: '**',
        loadComponent: () =>
          import('./pages/not-found/not-found').then((c) => c.NotFound),
        title: 'NotFound',
      },
    ],
  },
];
