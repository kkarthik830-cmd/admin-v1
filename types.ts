export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'manager' | 'support';
  avatar?: string;
  status: 'active' | 'banned';
}

export interface Restaurant {
  id: string;
  name: string;
  cuisine: string[];
  rating: number;
  totalRatings: number;
  address: string;
  isActive: boolean;
  image: string;
  revenue: number;
  ordersCount: number;
}

export interface MenuItem {
  id: string;
  restaurantId: string;
  name: string;
  description: string;
  price: number;
  category: string;
  isAvailable: boolean;
  image?: string;
}

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  restaurantId: string;
  restaurantName: string;
  items: { name: string; quantity: number; price: number }[];
  total: number;
  status: 'pending' | 'preparing' | 'out_for_delivery' | 'delivered' | 'cancelled';
  timestamp: string;
  driverId?: string;
}

export interface Driver {
  id: string;
  name: string;
  status: 'online' | 'offline' | 'busy';
  phone: string;
  totalDeliveries: number;
  rating: number;
  currentLocation?: string;
}

export interface DashboardStats {
  totalOrders: number;
  totalRevenue: number;
  activeRestaurants: number;
  activeDrivers: number;
  recentOrders: Order[];
}

// Chart Data Types
export interface RevenueData {
  name: string;
  revenue: number;
  orders: number;
}
