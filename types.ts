export type TableStatus = 'available' | 'reserved' | 'occupied';

export interface Table {
  id: number;
  label: string;
  status: TableStatus;
  type: 'window' | 'booth' | 'standard';
  seats: number;
}

export interface MenuItem {
  id: string;
  name: string;
  category: 'Appetizers' | 'Mains' | 'Specials' | 'Drinks';
  price: number;
  image: string;
  description: string;
}

export interface CartItem extends MenuItem {
  quantity: number;
  notes?: string;
}

export interface Order {
  id: string;
  tableId: number;
  items: CartItem[];
  status: 'pending' | 'cooking' | 'ready' | 'served';
  createdAt: number; // timestamp
}

export interface CustomerProfile {
  name: string;
  points: number;
  preferences: string[];
  recentOrders: string[];
}

export interface SalesMetric {
  day: string;
  sales: number;
}
