export interface Cabinet {
  id: number;
  name: string;
  products: Product[];
}

export interface Product {
  id: number;
  name: string;
  expirationDate: string;
  capacity: number;
  quantity: number;
  type?: string;
}