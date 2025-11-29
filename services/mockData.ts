import { Restaurant, Order, Driver, MenuItem, RevenueData } from '../types';

export const MOCK_RESTAURANTS: Restaurant[] = [
  {
    id: '1',
    name: 'Spicy Dragon',
    cuisine: ['Chinese', 'Asian'],
    rating: 4.5,
    totalRatings: 120,
    address: '123 Main St, Tech City',
    isActive: true,
    image: 'https://picsum.photos/200/200?random=1',
    revenue: 15400,
    ordersCount: 450,
  },
  {
    id: '2',
    name: 'Burger Kingpin',
    cuisine: ['American', 'Fast Food'],
    rating: 4.2,
    totalRatings: 85,
    address: '456 Market Ave, Foodie Town',
    isActive: true,
    image: 'https://picsum.photos/200/200?random=2',
    revenue: 12300,
    ordersCount: 380,
  },
  {
    id: '3',
    name: 'La Pizzeria',
    cuisine: ['Italian', 'Pizza'],
    rating: 4.8,
    totalRatings: 300,
    address: '789 Cheese Blvd, Little Italy',
    isActive: true,
    image: 'https://picsum.photos/200/200?random=3',
    revenue: 25000,
    ordersCount: 600,
  },
  {
    id: '4',
    name: 'Sushi Zen',
    cuisine: ['Japanese', 'Sushi'],
    rating: 4.9,
    totalRatings: 150,
    address: '101 Ocean Dr, Coastal City',
    isActive: false,
    image: 'https://picsum.photos/200/200?random=4',
    revenue: 8900,
    ordersCount: 120,
  }
];

export const MOCK_MENU_ITEMS: MenuItem[] = [
  { id: '101', restaurantId: '1', name: 'Kung Pao Chicken', description: 'Spicy diced chicken with peanuts.', price: 12.99, category: 'Main', isAvailable: true, image: 'https://picsum.photos/100/100?random=10' },
  { id: '102', restaurantId: '1', name: 'Spring Rolls', description: 'Crispy veggie rolls.', price: 5.99, category: 'Appetizer', isAvailable: true, image: 'https://picsum.photos/100/100?random=11' },
  { id: '201', restaurantId: '2', name: 'Double Cheeseburger', description: 'Two beef patties with cheddar.', price: 10.99, category: 'Main', isAvailable: true, image: 'https://picsum.photos/100/100?random=12' },
  { id: '301', restaurantId: '3', name: 'Margherita Pizza', description: 'Classic tomato and basil.', price: 14.99, category: 'Pizza', isAvailable: true, image: 'https://picsum.photos/100/100?random=13' },
];

export const MOCK_DRIVERS: Driver[] = [
  { id: 'd1', name: 'John Doe', status: 'online', phone: '555-0101', totalDeliveries: 150, rating: 4.8 },
  { id: 'd2', name: 'Jane Smith', status: 'busy', phone: '555-0102', totalDeliveries: 320, rating: 4.9 },
  { id: 'd3', name: 'Bob Johnson', status: 'offline', phone: '555-0103', totalDeliveries: 80, rating: 4.5 },
];

export const MOCK_ORDERS: Order[] = [
  {
    id: 'ORD-001',
    customerId: 'c1',
    customerName: 'Alice Wonderland',
    restaurantId: '1',
    restaurantName: 'Spicy Dragon',
    items: [{ name: 'Kung Pao Chicken', quantity: 1, price: 12.99 }],
    total: 12.99,
    status: 'preparing',
    timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(), // 15 mins ago
  },
  {
    id: 'ORD-002',
    customerId: 'c2',
    customerName: 'Charlie Brown',
    restaurantId: '3',
    restaurantName: 'La Pizzeria',
    items: [{ name: 'Margherita Pizza', quantity: 2, price: 14.99 }],
    total: 29.98,
    status: 'out_for_delivery',
    timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(), // 45 mins ago
    driverId: 'd2',
  },
  {
    id: 'ORD-003',
    customerId: 'c3',
    customerName: 'David Lee',
    restaurantId: '2',
    restaurantName: 'Burger Kingpin',
    items: [{ name: 'Double Cheeseburger', quantity: 1, price: 10.99 }],
    total: 10.99,
    status: 'delivered',
    timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(), // 2 hours ago
    driverId: 'd1',
  },
    {
    id: 'ORD-004',
    customerId: 'c4',
    customerName: 'Sarah Conner',
    restaurantId: '1',
    restaurantName: 'Spicy Dragon',
    items: [{ name: 'Spring Rolls', quantity: 3, price: 5.99 }],
    total: 17.97,
    status: 'pending',
    timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(), // 5 mins ago
  }
];

export const REVENUE_DATA: RevenueData[] = [
  { name: 'Mon', revenue: 4000, orders: 240 },
  { name: 'Tue', revenue: 3000, orders: 139 },
  { name: 'Wed', revenue: 2000, orders: 980 },
  { name: 'Thu', revenue: 2780, orders: 390 },
  { name: 'Fri', revenue: 1890, orders: 480 },
  { name: 'Sat', revenue: 2390, orders: 380 },
  { name: 'Sun', revenue: 3490, orders: 430 },
];
