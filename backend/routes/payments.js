const express = require('express');
const router = express.Router();

// Importar controladores
const {
  getUserPaymentMethods,
  addPaymentMethod,
  updatePaymentMethod,
  deletePaymentMethod,
  setDefaultPaymentMethod,
  createPaymentIntent,
  confirmPayment,
  getPaymentHistory,
  createPaymentIntentElements,
  confirmPaymentElements,
  createSetupIntent,
  confirmSetupIntent,
  createSimpleSetupIntent,
  testEndpoint
} = require('../controllers/paymentController');

// Rutas para métodos de pago
router.get('/user/:userId', getUserPaymentMethods);
router.post('/user/:userId', addPaymentMethod);
router.put('/user/:userId/:paymentMethodId', updatePaymentMethod);
router.delete('/user/:userId/:paymentMethodId', deletePaymentMethod);
router.put('/user/:userId/:paymentMethodId/default', setDefaultPaymentMethod);

// Rutas para pagos
router.post('/create-payment-intent', createPaymentIntent);
router.post('/confirm-payment/:paymentIntentId', confirmPayment);
router.get('/user/:userId/history', getPaymentHistory);

// Rutas para Stripe Elements
router.post('/create-payment-intent-elements', createPaymentIntentElements);
router.post('/confirm-payment-elements/:paymentIntentId', confirmPaymentElements);

// Rutas para Setup Intents (Stripe Elements)
router.post('/user/:userId/create-setup-intent', createSetupIntent);
router.post('/user/:userId/confirm-setup-intent', confirmSetupIntent);
router.post('/user/:userId/create-simple-setup-intent', createSimpleSetupIntent);

// Ruta de prueba
router.get('/test', testEndpoint);

module.exports = router;
