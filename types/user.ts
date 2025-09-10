export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  addresses: DeliveryAddress[];
  paymentMethods: PaymentMethod[];
  preferences: UserPreferences;
}

export interface DeliveryAddress {
  id: string;
  name: string;
  address: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  isDefault: boolean;
  instructions?: string;
}

export interface PaymentMethod {
  id: string;
  type: 'card' | 'cash' | 'digital';
  lastFour?: string;
  isDefault: boolean;
}

export interface UserPreferences {
  notifications: {
    orderUpdates: boolean;
    promotions: boolean;
    newRestaurants: boolean;
  };
  language: string;
  currency: string;
}
