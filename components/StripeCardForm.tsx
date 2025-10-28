import { PAYMENT_CONFIG } from '@/constants/Config';
import { CardElement, Elements, useElements, useStripe } from '@stripe/react-stripe-js';
import { loadStripe, Stripe } from '@stripe/stripe-js';
import React, { useState } from 'react';

const stripePromise: Promise<Stripe | null> = loadStripe(PAYMENT_CONFIG.stripePublishableKey);

type StripeCardFormProps = {
  clientSecret: string;
  onSuccess: (setupIntentId: string) => void;
  onError: (message: string) => void;
};

function InnerCardForm({ clientSecret, onSuccess, onError }: StripeCardFormProps) {
  const stripe = useStripe();
  const elements = useElements();
  const [submitting, setSubmitting] = useState(false);

  const handleClick = async () => {
    if (!stripe || !elements || submitting) return;

    setSubmitting(true);
    try {
      const card = elements.getElement(CardElement);
      if (!card) {
        onError('No se encontró el elemento de tarjeta');
        setSubmitting(false);
        return;
      }

      const { error, setupIntent } = await stripe.confirmCardSetup(clientSecret, {
        payment_method: {
          card,
          billing_details: { name: 'Juan Pérez' },
        },
      });

      if (error) {
        onError(error.message || 'Error confirmando la tarjeta');
      } else if (setupIntent) {
        // Quitar foco para evitar warnings de aria-hidden
        try { (card as any).blur?.(); } catch {}
        onSuccess(setupIntent.id);
      }
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Error inesperado');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <div style={{ padding: 12, border: '1px solid #e0e0e0', borderRadius: 8 }}>
        <CardElement options={{ hidePostalCode: true }} />
      </div>
      <button type="button" onClick={handleClick} disabled={!stripe || submitting} style={{
        backgroundColor: '#4CAF50', color: '#fff', border: 0, borderRadius: 8,
        padding: '12px 16px', cursor: 'pointer'
      }}>
        {submitting ? 'Guardando...' : 'Guardar método de pago'}
      </button>
    </div>
  );
}

export function StripeCardForm({ clientSecret, onSuccess, onError }: StripeCardFormProps) {
  return (
    <Elements stripe={stripePromise} options={{ clientSecret }}>
      <InnerCardForm clientSecret={clientSecret} onSuccess={onSuccess} onError={onError} />
    </Elements>
  );
} 