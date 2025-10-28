import { API_CONFIG } from '@/constants/Config';
import {
    CreatePaymentMethodRequest,
    PaymentMethod,
    PaymentResponse
} from '@/types/payment';

class PaymentService {
  private baseUrl: string;

  constructor() {
    this.baseUrl = API_CONFIG.paymentsBaseUrl + API_CONFIG.endpoints.payments;
  }

  private async makeRequest<T>(
    endpoint: string, 
    options: RequestInit = {}
  ): Promise<PaymentResponse> {
    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        ...options,
      });

      const data = await response.json();

      if (!response.ok) {
        return {
          success: false,
          error: data.message || 'Error en la petición',
        };
      }

      return {
        success: true,
        data,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Error de conexión',
      };
    }
  }

  // Obtener métodos de pago del usuario
  async getPaymentMethods(userId: string): Promise<PaymentResponse> {
    return this.makeRequest(`/user/${userId}`);
  }

  // Agregar nuevo método de pago
  async addPaymentMethod(
    userId: string, 
    paymentData: CreatePaymentMethodRequest
  ): Promise<PaymentResponse> {
    return this.makeRequest(`/user/${userId}`, {
      method: 'POST',
      body: JSON.stringify(paymentData),
    });
  }

  // Actualizar método de pago
  async updatePaymentMethod(
    userId: string,
    paymentMethodId: string,
    updates: Partial<PaymentMethod>
  ): Promise<PaymentResponse> {
    return this.makeRequest(`/user/${userId}/${paymentMethodId}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  }

  // Eliminar método de pago
  async deletePaymentMethod(
    userId: string,
    paymentMethodId: string
  ): Promise<PaymentResponse> {
    return this.makeRequest(`/user/${userId}/${paymentMethodId}`, {
      method: 'DELETE',
    });
  }

  // Establecer método de pago por defecto
  async setDefaultPaymentMethod(
    userId: string,
    paymentMethodId: string
  ): Promise<PaymentResponse> {
    return this.makeRequest(`/user/${userId}/${paymentMethodId}/default`, {
      method: 'PUT',
    });
  }

  // Crear intención de pago
  async createPaymentIntent(
    amount: number,
    currency: string = 'MXN',
    orderId?: string
  ): Promise<PaymentResponse> {
    return this.makeRequest('/create-payment-intent', {
      method: 'POST',
      body: JSON.stringify({ amount, currency, orderId }),
    });
  }

  // Confirmar pago
  async confirmPayment(
    paymentIntentId: string,
    paymentMethodId: string
  ): Promise<PaymentResponse> {
    return this.makeRequest(`/confirm-payment/${paymentIntentId}`, {
      method: 'POST',
      body: JSON.stringify({ paymentMethodId }),
    });
  }

  // Obtener historial de pagos
  async getPaymentHistory(userId: string): Promise<PaymentResponse> {
    return this.makeRequest(`/user/${userId}/history`);
  }

  // Procesar webhook (para confirmaciones del servidor)
  async processWebhook(webhookData: any): Promise<PaymentResponse> {
    return this.makeRequest('/webhook', {
      method: 'POST',
      body: JSON.stringify(webhookData),
    });
  }

  // Crear Setup Intent para guardar métodos de pago (Stripe Elements)
  async createSetupIntent(userId: string): Promise<PaymentResponse> {
    return this.makeRequest(`/user/${userId}/create-setup-intent`, {
      method: 'POST',
    });
  }

  // Confirmar Setup Intent y guardar método de pago en BD
  async confirmSetupIntent(userId: string, setupIntentId: string): Promise<PaymentResponse> {
    return this.makeRequest(`/user/${userId}/confirm-setup-intent`, {
      method: 'POST',
      body: JSON.stringify({ setupIntentId }),
    });
  }
}

export const paymentService = new PaymentService();
