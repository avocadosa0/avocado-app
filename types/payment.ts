export interface PaymentMethod {
  id: string;
  userId: string;
  type: 'card' | 'cash' | 'digital';
  cardDetails?: {
    lastFour: string;
    brand: string;
    expiryMonth: number;
    expiryYear: number;
  };
  isDefault: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface PaymentIntent {
  id: string;
  amount: number;
  currency: string;
  status: 'pending' | 'succeeded' | 'failed' | 'canceled';
  clientSecret: string;
  paymentMethodId?: string;
  orderId?: string;
  createdAt: string;
}

export interface PaymentHistory {
  id: string;
  userId: string;
  amount: number;
  currency: string;
  status: 'completed' | 'failed' | 'refunded';
  paymentMethod: PaymentMethod;
  orderId?: string;
  description: string;
  createdAt: string;
}

export interface CreatePaymentMethodRequest {
  type: 'card' | 'digital';
  cardDetails?: {
    number: string;
    expiryMonth: number;
    expiryYear: number;
    cvc: string;
    name: string;
  };
  isDefault?: boolean;
}

export interface PaymentResponse {
  success: boolean;
  data?: any;
  error?: string;
  message?: string;
}
