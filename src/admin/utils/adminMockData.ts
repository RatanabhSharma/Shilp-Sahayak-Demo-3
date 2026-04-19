export interface AdminProduct {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  description: string;
  tags: string[];
  images: string[];
  status: 'active' | 'inactive';
  featured: boolean;
  sales: number;
  createdAt: string;
}
export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  products: {
    productId: string;
    productName: string;
    quantity: number;
    price: number;
  }[];
  total: number;
  paymentStatus: 'pending' | 'completed' | 'failed';
  deliveryStatus:
  'pending' |
  'processing' |
  'shipped' |
  'delivered' |
  'cancelled';
  paymentMethod: 'credit_card' | 'debit_card' | 'upi' | 'cod';
  orderDate: string;
  shippingAddress: string;
}
export interface Category {
  id: string;
  name: string;
  description: string;
  image: string;
  status: 'active' | 'inactive';
  productCount: number;
}
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
  status: 'active' | 'suspended';
  dateJoined: string;
  lastLogin: string;
  ordersCount: number;
}
export const adminProducts: AdminProduct[] = [
{
  id: '1',
  name: 'Custom Keychain',
  category: 'Keychains',
  price: 299,
  stock: 150,
  description:
  'Personalized keychain with your name or design. Perfect gift for loved ones.',
  tags: ['customizable', 'gift', 'personalized'],
  images: [
  'https://images.unsplash.com/photo-1631173716529-fd1696a807b0?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80'],

  status: 'active',
  featured: true,
  sales: 245,
  createdAt: '2024-01-15'
},
{
  id: '2',
  name: '3D Lithoframe',
  category: 'Lithoframes',
  price: 799,
  stock: 75,
  description:
  'Turn your favorite photo into a stunning 3D lithoframe that glows in the dark.',
  tags: ['customizable', 'photo', 'gift'],
  images: [
  'https://images.unsplash.com/photo-1518998053901-5348d3961a04?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80'],

  status: 'active',
  featured: true,
  sales: 189,
  createdAt: '2024-01-20'
},
{
  id: '3',
  name: 'Modern Lightbox',
  category: 'Lightboxes',
  price: 1499,
  stock: 50,
  description:
  'Elegant lightbox with customizable designs. Creates a warm ambient light for any room.',
  tags: ['customizable', 'decor', 'lighting'],
  images: [
  'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80'],

  status: 'active',
  featured: false,
  sales: 134,
  createdAt: '2024-02-01'
},
{
  id: '4',
  name: 'Table Lamp',
  category: 'Lamps',
  price: 1299,
  stock: 30,
  description:
  'Modern 3D printed table lamp with geometric patterns. Available in multiple colors.',
  tags: ['lighting', 'decor'],
  images: [
  'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80'],

  status: 'active',
  featured: false,
  sales: 98,
  createdAt: '2024-02-10'
},
{
  id: '5',
  name: 'Showcase Side-Table Lamp',
  category: 'Lamps',
  price: 2499,
  stock: 20,
  description:
  'Elegant side-table lamp with built-in showcase for your collectibles.',
  tags: ['lighting', 'decor', 'premium'],
  images: [
  'https://images.unsplash.com/photo-1540932239986-30128078f3c5?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80'],

  status: 'active',
  featured: true,
  sales: 67,
  createdAt: '2024-02-15'
}];

export const orders: Order[] = [
{
  id: 'ORD-001',
  customerName: 'Rajesh Kumar',
  customerEmail: 'rajesh@example.com',
  products: [
  {
    productId: '1',
    productName: 'Custom Keychain',
    quantity: 2,
    price: 299
  }],

  total: 598,
  paymentStatus: 'completed',
  deliveryStatus: 'delivered',
  paymentMethod: 'upi',
  orderDate: '2024-03-15',
  shippingAddress: '123 MG Road, Bangalore - 560001'
},
{
  id: 'ORD-002',
  customerName: 'Priya Sharma',
  customerEmail: 'priya@example.com',
  products: [
  { productId: '2', productName: '3D Lithoframe', quantity: 1, price: 799 }],

  total: 799,
  paymentStatus: 'completed',
  deliveryStatus: 'shipped',
  paymentMethod: 'credit_card',
  orderDate: '2024-03-18',
  shippingAddress: '45 Park Street, Mumbai - 400001'
},
{
  id: 'ORD-003',
  customerName: 'Amit Patel',
  customerEmail: 'amit@example.com',
  products: [
  {
    productId: '3',
    productName: 'Modern Lightbox',
    quantity: 1,
    price: 1499
  }],

  total: 1499,
  paymentStatus: 'pending',
  deliveryStatus: 'processing',
  paymentMethod: 'cod',
  orderDate: '2024-03-20',
  shippingAddress: '78 Gandhi Nagar, Ahmedabad - 380001'
},
{
  id: 'ORD-004',
  customerName: 'Sneha Reddy',
  customerEmail: 'sneha@example.com',
  products: [
  {
    productId: '5',
    productName: 'Showcase Side-Table Lamp',
    quantity: 1,
    price: 2499
  }],

  total: 2499,
  paymentStatus: 'completed',
  deliveryStatus: 'pending',
  paymentMethod: 'upi',
  orderDate: '2024-03-22',
  shippingAddress: '90 Jubilee Hills, Hyderabad - 500001'
}];

export const categories: Category[] = [
{
  id: '1',
  name: 'Keychains',
  description: 'Customizable 3D printed keychains',
  image:
  'https://images.unsplash.com/photo-1631173716529-fd1696a807b0?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
  status: 'active',
  productCount: 12
},
{
  id: '2',
  name: 'Lithoframes',
  description: '3D printed photo frames that glow',
  image:
  'https://images.unsplash.com/photo-1518998053901-5348d3961a04?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
  status: 'active',
  productCount: 8
},
{
  id: '3',
  name: 'Lightboxes',
  description: 'Decorative lightboxes for ambiance',
  image:
  'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
  status: 'active',
  productCount: 15
},
{
  id: '4',
  name: 'Lamps',
  description: 'Modern 3D printed lamps',
  image:
  'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
  status: 'active',
  productCount: 10
}];

export const users: User[] = [
{
  id: '1',
  name: 'Rajesh Kumar',
  email: 'rajesh@example.com',
  role: 'user',
  status: 'active',
  dateJoined: '2024-01-15',
  lastLogin: '2024-03-20',
  ordersCount: 5
},
{
  id: '2',
  name: 'Priya Sharma',
  email: 'priya@example.com',
  role: 'user',
  status: 'active',
  dateJoined: '2024-02-01',
  lastLogin: '2024-03-19',
  ordersCount: 3
},
{
  id: '3',
  name: 'Admin User',
  email: 'admin@shilpsahayak.com',
  role: 'admin',
  status: 'active',
  dateJoined: '2023-12-01',
  lastLogin: '2024-03-22',
  ordersCount: 0
},
{
  id: '4',
  name: 'Amit Patel',
  email: 'amit@example.com',
  role: 'user',
  status: 'active',
  dateJoined: '2024-02-15',
  lastLogin: '2024-03-18',
  ordersCount: 7
}];