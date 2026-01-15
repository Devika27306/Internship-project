import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-view',
  imports: [CommonModule, RouterLink],
  template: `
    <div class="container py-5">
      <h1>Product View - ID: {{productId}}</h1>
      <p>This is a test product view page.</p>
      <button class="btn btn-primary" (click)="goBack()">Back to Products</button>
    </div>
  `,
  styles: [`
    .container {
      text-align: center;
    }
  `]
})
export class ProductViewComponent implements OnInit {
  productId: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.productId = this.route.snapshot.paramMap.get('id');
    console.log('Product View - ID:', this.productId);
  }

  goBack(): void {
    this.router.navigate(['/products']);
  }
}