# 🥑 Avocado - App de Delivery para Bacalar

## 📱 Descripción del Proyecto

Avocado es una aplicación de delivery similar a Tomato.mx, específicamente diseñada para la ciudad de Bacalar, Quintana Roo. La aplicación permite a los usuarios pedir comida de restaurantes locales y recibirla en su domicilio.

## 🏗️ Estructura del Proyecto

### Navegación Principal (Tabs)
- **Inicio**: Pantalla principal con ofertas y restaurantes destacados
- **Restaurantes**: Lista de todos los restaurantes disponibles
- **Pedidos**: Historial de pedidos del usuario
- **Perfil**: Información del usuario y configuraciones

### Carpetas Principales
```
app/
├── (tabs)/           # Navegación principal por tabs
├── restaurant/       # Detalles de restaurantes
├── menu/            # Menús de restaurantes
├── cart/            # Carrito de compras
├── checkout/        # Proceso de pago
└── order/           # Detalles de pedidos

components/
├── delivery/        # Componentes específicos para delivery
├── ui/              # Componentes de interfaz reutilizables
└── common/          # Componentes comunes

types/               # Definiciones de TypeScript
services/            # Servicios de API
store/               # Estado global (Redux/Zustand)
constants/           # Configuraciones y constantes
```

## 🚀 Cómo Empezar

### 1. Instalación
```bash
npm install
```

### 2. Ejecutar la aplicación
```bash
npm start
```

### 3. Abrir en dispositivo
- **iOS**: Presiona `i` en la terminal
- **Android**: Presiona `a` en la terminal
- **Web**: Presiona `w` en la terminal

## 📋 Próximos Pasos

### Fase 1: UI/UX Básica ✅
- [x] Estructura de navegación
- [x] Pantallas principales
- [x] Componentes básicos
- [x] Tipos de datos

### Fase 2: Funcionalidades Core
- [ ] Detalle de restaurantes
- [ ] Visualización de menús
- [ ] Carrito de compras
- [ ] Sistema de pedidos
- [ ] Autenticación de usuarios

### Fase 3: Integración Backend
- [ ] API de restaurantes
- [ ] API de pedidos
- [ ] Sistema de pagos
- [ ] Notificaciones push

### Fase 4: Funcionalidades Avanzadas
- [ ] Seguimiento de pedidos en tiempo real
- [ ] Sistema de calificaciones
- [ ] Promociones y descuentos
- [ ] Múltiples direcciones de entrega

## �� Diseño y UX

### Colores Principales
- Verde: #4CAF50 (representa frescura y naturaleza)
- Verde Oscuro: #2E7D32 (para modo oscuro)
- Accent: Colores de la marca Avocado

### Componentes Clave
- `RestaurantCard`: Tarjeta de restaurante con información básica
- `MenuItem`: Elemento del menú con precio y descripción
- `CartItem`: Elemento en el carrito
- `OrderStatus`: Estado del pedido

## 🔧 Tecnologías Utilizadas

- **React Native** con Expo
- **Expo Router** para navegación
- **TypeScript** para tipado
- **Expo Vector Icons** para iconografía
- **React Native Reanimated** para animaciones

## 📱 Características de la App

### Para el Cliente
- Explorar restaurantes locales
- Ver menús detallados
- Agregar items al carrito
- Realizar pedidos
- Seguir el estado del pedido
- Calificar restaurantes
- Gestionar perfil y direcciones

### Restaurantes (Futuro)
- Gestionar menú
- Recibir pedidos
- Actualizar estado de pedidos
- Ver estadísticas

## 🌟 Características Especiales para Bacalar

- Enfoque en restaurantes locales
- Soporte para turistas y residentes
- Integración con atractivos turísticos
- Idiomas: Español e Inglés
- Moneda: Pesos Mexicanos (MXN)

## 📞 Contacto y Soporte

Para dudas sobre el desarrollo o contribuciones, contacta al equipo de desarrollo.

---

**¡Bienvenido al desarrollo de Avocado! 🥑**
