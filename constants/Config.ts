// Configuración general de la aplicación Avocado
export const APP_CONFIG = {
  name: 'Avocado',
  version: '1.0.0',
  city: 'Bacalar',
  currency: 'MXN',
  language: 'es',
  timezone: 'America/Cancun',
};

// URLs de la API (cuando esté lista)
export const API_CONFIG = {
  baseUrl: 'https://api.avocado-bacalar.com', // URL de ejemplo
  paymentsBaseUrl: 'http://localhost:3000', // Backend de pagos local
  endpoints: {
    restaurants: '/restaurants',
    menu: '/menu',
    orders: '/orders',
    users: '/users',
    auth: '/auth',
    payments: '/api/payments',
  },
};

// Configuración de delivery
export const DELIVERY_CONFIG = {
  maxDeliveryRadius: 10, // km
  estimatedDeliveryTime: 30, // minutos
  minOrderAmount: 50, // MXN
  deliveryFee: 25, // MXN
};

// Configuración de pagos
export const PAYMENT_CONFIG = {
  supportedMethods: ['card', 'cash', 'digital'],
  currency: 'MXN',
  stripePublishableKey: process.env.EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY || '',
};
