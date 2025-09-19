import { Component } from '@angular/core';

@Component({
  selector: 'app-imagecarousel',
  templateUrl: './imagecarousel.component.html',
  styleUrls: ['./imagecarousel.component.css']
})
export class ImagecarouselComponent {
  slides = [
    { id: 1, image: 'assets/images/c-image1.png', alt: 'First Slide' },
    { id: 2, image: 'assets/images/c-image2.png', alt: 'Second Slide' },
    { id: 3, image: 'assets/images/c-image3.png', alt: 'Third Slide' },
    { id: 4, image: 'assets/images/c-image4.png', alt: 'forth Slide' },
    
  ];

}
