import { MenuItem, Restaurant } from '@/types/delivery';

export const mockMenuItems: MenuItem[] = [
  {
    id: '1',
    name: 'Tacos de camarón',
    description: 'Tortillas de maíz rellenas de camarones al ajillo y guacamole.',
    price: 120,
    image: 'https://plus.unsplash.com/premium_photo-1676466884050-3b95749bd1eb?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170',
    isAvailable: true,
  },
  {
    id: '2',
    name: 'Ceviche mixto',
    description: 'Pescado, camarón y pulpo marinados en limón con cebolla morada y cilantro.',
    price: 150,
    image: 'https://images.unsplash.com/photo-1535399831218-d5bd36d1a6b3?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2070',
    isAvailable: true,
  },
  {
    id: '3',
    name: 'Enchiladas verdes',
    description: 'Rellenas de pollo, bañadas en salsa verde y gratinadas con queso.',
    price: 95,
    image: 'https://cdn7.kiwilimon.com/recetaimagen/36938/640x640/50874.jpg.webp',
    isAvailable: false,
  },
];

export const mockRestaurants: Restaurant[] = [
  {
    id: 'r1',
    name: 'La Cabaña del Lago',
    description: 'Especialidad en mariscos y vista al hermoso lago de Bacalar.',
    image: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092',
    rating: 4.8,
    isOpen: true,
    deliveryTime: '25-35 min',
    deliveryFee: 25,
    menu: mockMenuItems,
  },
  {
    id: 'r2',
    name: 'El Jardín Verde',
    description: 'Comida vegetariana y vegana con ingredientes locales y orgánicos.',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836',
    rating: 4.6,
    isOpen: false,
    deliveryTime: '30-45 min',
    deliveryFee: 20,
    menu: mockMenuItems,
  },
  {
    id: 'r3',
    name: 'Taquería El Güero',
    description: 'Los mejores tacos de Bacalar con salsas caseras.',
    image: 'https://i.imgur.com/hyrCXTj.jpeg',
    rating: 4.9,
    isOpen: true,
    deliveryTime: '20-30 min',
    deliveryFee: 15,
    menu: mockMenuItems,
  },
  
];
