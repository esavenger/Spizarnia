import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { PantryService } from '../../services/pantry';
import { Cabinet } from '../../models/cabinet';

@Component({
  selector: 'app-cabinet-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './cabinet-list.html',
  styleUrl: './cabinet-list.css'
})
export class CabinetList implements OnInit {
  cabinets: Cabinet[] = [];
  cabinetForm: FormGroup;

  constructor(
    private pantryService: PantryService,
    private fb: FormBuilder
  ) {
    this.cabinetForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]]
    });
  }

  ngOnInit() {
    this.pantryService.cabinets$.subscribe(cabinets => {
      this.cabinets = cabinets;
    });
  }

  addCabinet() {
    if (this.cabinetForm.valid) {
      this.pantryService.addCabinet(this.cabinetForm.value.name);
      this.cabinetForm.reset();
    }
  }

  deleteCabinet(id: number) {
    if (confirm('Na pewno usunąć szafkę?')) {
      this.pantryService.deleteCabinet(id);
    }
  }
}