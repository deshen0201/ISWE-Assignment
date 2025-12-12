import { MenuItem, Table } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'm1',
    name: 'Nasi Lemak Burger',
    category: 'Specials',
    price: 28.00,
    description: 'Crispy chicken thigh with sambal, cucumber, anchovies, peanuts between toasted buns.',
    image: 'https://i.imgur.com/BrHJJZq.jpeg'
  },
  {
    id: 'm2',
    name: 'Laksa Spaghetti',
    category: 'Specials',
    price: 24.50,
    description: 'Italian pasta tossed in a creamy, spicy Nyonya Laksa gravy with shrimp.',
    image: 'https://images.unsplash.com/photo-1591814468924-caf88d1232e1?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'm3',
    name: 'Satay Platter (12pcs)',
    category: 'Appetizers',
    price: 32.00,
    description: 'Mix of Chicken and Beef satay served with homemade peanut sauce.',
    image: 'https://i.imgur.com/POSP2Lr.jpeg'
  },
  {
    id: 'm4',
    name: 'Roti Canai Nachos',
    category: 'Appetizers',
    price: 18.00,
    description: 'Crispy Roti Canai chips topped with curry minced beef and cheese.',
    image: 'https://i.imgur.com/RFTJogH.jpeg'
  },
  {
    id: 'm5',
    name: 'Char Kway Teow',
    category: 'Mains',
    price: 16.00,
    description: 'Wok-fried flat noodles with cockles, prawns, and chinese sausage.',
    image: 'https://i.imgur.com/4B3VdVI.jpeg'
  },
  {
    id: 'm6',
    name: 'Teh Tarik (Less Sweet)',
    category: 'Drinks',
    price: 6.50,
    description: 'Pulled milk tea, frothy and smooth.',
    image: 'https://i.imgur.com/pziRsUr.jpeg'
  },
  {
    id: 'm7',
    name: 'Sirap Bandung Float',
    category: 'Drinks',
    price: 9.00,
    description: 'Rose syrup with milk topped with vanilla ice cream.',
    image: 'https://i.imgur.com/HTyYBRW.jpeg'
  },
  {
    id: 'm8',
    name: 'Beef Rendang',
    category: 'Mains',
    price: 35.00,
    description: 'Slow cooked beef in rich coconut spice paste.',
    image: 'https://i.imgur.com/kOHQkxz.jpeg'
  }
];

export const INITIAL_TABLES: Table[] = [
  { id: 1, label: 'T1', status: 'available', type: 'window', seats: 4 },
  { id: 2, label: 'T2', status: 'available', type: 'window', seats: 4 },
  { id: 3, label: 'T3', status: 'available', type: 'window', seats: 2 },
  { id: 4, label: 'T4', status: 'occupied', type: 'standard', seats: 4 }, // Pre-occupied for demo
  { id: 5, label: 'T5', status: 'available', type: 'standard', seats: 4 }, // The demo target
  { id: 6, label: 'T6', status: 'available', type: 'booth', seats: 6 },
  { id: 7, label: 'T7', status: 'available', type: 'booth', seats: 6 },
  { id: 8, label: 'T8', status: 'available', type: 'standard', seats: 2 },
];