import { Component } from '@angular/core';

@Component({
  selector: 'app-productlist',
  templateUrl: './productlist.component.html',
  styleUrls: ['./productlist.component.css']
})
export class ProductlistComponent {

  products = [
    {
      id:1,
      name: 'Product 1',
      price: 499,
      rating: 4,
      description: 'This is a short description for product 1.',
      image: 'assets/images/product1.jpg',
      discountPrice: 120,
    },
    {
      id:2,
      name: 'Product 2',
      price: 350,
      rating: 5,
      description: 'This is a short description for product 2.',
      image: 'assets/images/product2.jpg',
      discountPrice: 120,
    },
    {
      id:3,
      name: 'Product 3',
      price: 699,
      rating: 3,
      description: 'This is a short description for product 3.',
      image: 'assets/images/product3.jpg',
      discountPrice: 120,
    },
    {
      id:4,
      name: 'Product 4',
      price: 899,
      rating: 4,
      description: 'This is a short description for product 4.',
      image: 'assets/images/product4.png',
      discountPrice: 120,
    },
    {
      id:5,
      name: 'Product 5',
      price: 750,
      rating: 4,
      description: 'This is a short description for product 5.',
      image: 'assets/images/product5.jpg',
      discountPrice: 120,
    },
    {
      id:6,
      name: 'Product 6',
      price: 3229,
      rating: 4,
      description: 'This is a short description for product 6.',
      image: 'assets/images/product6.jpg',
      discountPrice: 120,
    },
    {
      id:7,
      name: 'Product 7',
      price: 559,
      rating: 4,
      description: 'This is a short description for product 7.',
      image: 'assets/images/product7.jpg',
      discountPrice: 120,
    },
    {
      id:8,
      name: 'Product 8',
      price: 850,
      rating: 3.5,
      description: 'This is a short description for product 7.',
      image: 'assets/images/product8.jpg',
      discountPrice: 120,
    }
  ];

  onAddToCart(item:any){

  }

}
