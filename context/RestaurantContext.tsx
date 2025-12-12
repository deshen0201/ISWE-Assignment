import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Table, Order, TableStatus, SalesMetric } from '../types';
import { INITIAL_TABLES as DefaultTables } from '../constants';

interface RestaurantContextType {
  tables: Table[];
  orders: Order[];
  revenue: number;
  customerName: string;
  updateTableStatus: (id: number, status: TableStatus) => void;
  addOrder: (order: Order) => void;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  processPayment: (tableId: number, amount: number) => void;
  salesData: SalesMetric[];
}

const RestaurantContext = createContext<RestaurantContextType | undefined>(undefined);

// Initial demo orders to showcase KDS functionality
const DEMO_ORDERS: Order[] = [
  {
    id: 'o1',
    tableId: 5,
    items: [
      { id: 'm1', name: 'Nasi Lemak Burger', category: 'Specials', price: 28, quantity: 2, description: '...', image: '...', notes: 'Extra Spicy' },
      { id: 'm6', name: 'Teh Tarik', category: 'Drinks', price: 6.5, quantity: 2, description: '...', image: '...', notes: 'Kurang Manis' }
    ],
    status: 'cooking',
    createdAt: Date.now() - (1000 * 60 * 4) // 4 mins ago (Green)
  },
  {
    id: 'o2',
    tableId: 7,
    items: [
      { id: 'm3', name: 'Satay Platter', category: 'Appetizers', price: 32, quantity: 1, description: '...', image: '...' },
      { id: 'm5', name: 'Char Kway Teow', category: 'Mains', price: 16, quantity: 3, description: '...', image: '...', notes: 'No Cockles' }
    ],
    status: 'cooking',
    createdAt: Date.now() - (1000 * 60 * 12) // 12 mins ago (Yellow)
  },
  {
    id: 'o3',
    tableId: 2,
    items: [
      { id: 'm8', name: 'Beef Rendang', category: 'Mains', price: 35, quantity: 1, description: '...', image: '...' },
      { id: 'm2', name: 'Laksa Spaghetti', category: 'Specials', price: 24.5, quantity: 1, description: '...', image: '...' }
    ],
    status: 'cooking',
    createdAt: Date.now() - (1000 * 60 * 26) // 26 mins ago (Red)
  },
  {
    id: 'o4',
    tableId: 6,
    items: [
      { id: 'm4', name: 'Roti Canai Nachos', category: 'Appetizers', price: 18, quantity: 1, description: '...', image: '...' }
    ],
    status: 'cooking',
    createdAt: Date.now() - (1000 * 60 * 1) // 1 min ago (Green)
  }
];

export const RestaurantProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [tables, setTables] = useState<Table[]>(DefaultTables);
  const [orders, setOrders] = useState<Order[]>(DEMO_ORDERS);
  const [revenue, setRevenue] = useState(12450); // Starting simulated revenue
  const [salesData, setSalesData] = useState<SalesMetric[]>([
    { day: 'Mon', sales: 4000 },
    { day: 'Tue', sales: 3000 },
    { day: 'Wed', sales: 5000 },
    { day: 'Thu', sales: 2780 },
    { day: 'Fri', sales: 6890 },
    { day: 'Sat', sales: 8390 },
    { day: 'Sun', sales: 7490 },
  ]);

  const updateTableStatus = (id: number, status: TableStatus) => {
    setTables(prev => prev.map(t => t.id === id ? { ...t, status } : t));
  };

  const addOrder = (order: Order) => {
    setOrders(prev => [...prev, order]);
    // Automatically set table to occupied if ordered
    updateTableStatus(order.tableId, 'occupied');
  };

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
  };

  const processPayment = (tableId: number, amount: number) => {
    setRevenue(prev => prev + amount);
    updateTableStatus(tableId, 'available');
    // Archive orders for this table (remove from active KDS/Waiter view)
    setOrders(prev => prev.filter(o => o.tableId !== tableId));
    
    // Simulate updating graph
    const today = new Date().toLocaleDateString('en-US', { weekday: 'short' });
    setSalesData(prev => prev.map(d => d.day === today ? { ...d, sales: d.sales + amount } : d));
  };

  return (
    <RestaurantContext.Provider value={{
      tables,
      orders,
      revenue,
      customerName: "Sarah",
      updateTableStatus,
      addOrder,
      updateOrderStatus,
      processPayment,
      salesData
    }}>
      {children}
    </RestaurantContext.Provider>
  );
};

export const useRestaurant = () => {
  const context = useContext(RestaurantContext);
  if (!context) throw new Error("useRestaurant must be used within RestaurantProvider");
  return context;
};