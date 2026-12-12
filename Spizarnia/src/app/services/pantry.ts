import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Cabinet, Product } from '../models/cabinet';

@Injectable({
  providedIn: 'root'
})
export class PantryService {
  private cabinetsSubject = new BehaviorSubject<Cabinet[]>([]);
  cabinets$ = this.cabinetsSubject.asObservable();

  private nextCabinetId = 1;
  private nextProductId = 1;

  constructor() {
    this.loadFromLocalStorage();
  }

  private loadFromLocalStorage() {
    if (typeof window === 'undefined' || !window.localStorage) {
      return;
    }
    const data = localStorage.getItem('pantry');
    if (data) {
      try {
        const cabinets: Cabinet[] = JSON.parse(data);
        this.cabinetsSubject.next(cabinets);
        this.updateNextIds(cabinets);
      } catch (e) {
        console.error('Błąd odczytu danych z localStorage', e);
      }
    }
  }

  private saveToLocalStorage() {
    if (typeof window === 'undefined' || !window.localStorage) {
      return;
    }
    localStorage.setItem('pantry', JSON.stringify(this.cabinetsSubject.value));
  }

  private updateNextIds(cabinets: Cabinet[]) {
    this.nextCabinetId = Math.max(0, ...cabinets.map(c => c.id)) + 1;
    const allProducts = cabinets.flatMap(c => c.products);
    this.nextProductId = Math.max(0, ...allProducts.map(p => p.id)) + 1;
  }

  getCabinets(): Cabinet[] {
    return this.cabinetsSubject.value;
  }

  addCabinet(name: string) {
    const newCabinet: Cabinet = {
      id: this.nextCabinetId++,
      name,
      products: []
    };
    const updated = [...this.cabinetsSubject.value, newCabinet];
    this.cabinetsSubject.next(updated);
    this.saveToLocalStorage();
  }

  deleteCabinet(id: number) {
    const updated = this.cabinetsSubject.value.filter(c => c.id !== id);
    this.cabinetsSubject.next(updated);
    this.saveToLocalStorage();
  }

  addProduct(cabinetId: number, product: Omit<Product, 'id'>) {
    const cabinets = this.cabinetsSubject.value.map(cabinet => {
      if (cabinet.id === cabinetId) {
        const newProduct: Product = { ...product, id: this.nextProductId++ };
        return { ...cabinet, products: [...cabinet.products, newProduct] };
      }
      return cabinet;
    });
    this.cabinetsSubject.next(cabinets);
    this.saveToLocalStorage();
  }

  deleteProduct(cabinetId: number, productId: number) {
    const cabinets = this.cabinetsSubject.value.map(cabinet => {
      if (cabinet.id === cabinetId) {
        return {
          ...cabinet,
          products: cabinet.products.filter(p => p.id !== productId)
        };
      }
      return cabinet;
    });
    this.cabinetsSubject.next(cabinets);
    this.saveToLocalStorage();
  }

  getCabinetById(id: number): Cabinet | undefined {
    return this.cabinetsSubject.value.find(c => c.id === id);
  }
}