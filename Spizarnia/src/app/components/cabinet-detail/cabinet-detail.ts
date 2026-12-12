import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PantryService } from '../../services/pantry';
import { Cabinet, Product } from '../../models/cabinet';

@Component({
  selector: 'app-cabinet-detail',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './cabinet-detail.html',
  styleUrl: './cabinet-detail.css'
})
export class CabinetDetail implements OnInit {
  cabinet?: Cabinet;
  productForm: FormGroup;

  constructor(
    private route: ActivatedRoute,
    private pantryService: PantryService,
    private fb: FormBuilder
  ) {
    this.productForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      expirationDate: ['', Validators.required],
      capacity: [null, [Validators.required, Validators.min(1)]],
      quantity: [1, [Validators.required, Validators.min(1)]],
      type: ['']
    });
  }

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.pantryService.cabinets$.subscribe(() => {
      this.cabinet = this.pantryService.getCabinetById(id);
    });
  }

  addProduct() {
    if (this.productForm.valid && this.cabinet) {
      this.pantryService.addProduct(this.cabinet.id, this.productForm.value);
      this.productForm.reset({ quantity: 1 });
    }
  }

  deleteProduct(productId: number) {
    if (this.cabinet && confirm('Usunąć produkt?')) {
      this.pantryService.deleteProduct(this.cabinet.id, productId);
    }
  }

  isExpired(date: string): boolean {
    return new Date(date) < new Date();
  }
}