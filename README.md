# 🥑 Avocado - Delivery App para Bacalar

Una aplicación de delivery similar a Tomato.mx, diseñada específicamente para la ciudad de Bacalar, Quintana Roo.

## 📱 Características

- **Cliente**: Aplicación móvil para que los usuarios puedan pedir comida
- **UX/UI**: Diseño moderno y atractivo con tema personalizado
- **Tecnología**: React Native con Expo Router
- **Ubicación**: Enfocada en restaurantes de Bacalar

## 🏗️ Estructura del Proyecto

```
avocado/
├── app/                          # Navegación con Expo Router
│   ├── _layout.tsx              # Layout principal
│   ├── (tabs)/                  # Navegación por tabs
│   │   ├── _layout.tsx          # Layout de tabs
│   │   ├── index.tsx            # �� Inicio
│   │   ├── restaurants.tsx      # 🍽️ Restaurantes
│   │   ├── orders.tsx           # 🛍️ Pedidos
│   │   └── profile.tsx          # 👤 Perfil
│   └── +not-found.tsx           # Página 404
├── components/                   # Componentes reutilizables
│   ├── delivery/                # Componentes específicos de delivery
│   │   ├── RestaurantCard.tsx   # Tarjeta de restaurante
│   │   └── MenuItemCard.tsx     # Tarjeta de platillo
│   ├── restaurant/              # Componentes de restaurantes
│   ├── order/                   # Componentes de pedidos
│   ├── profile/                 # Componentes de perfil
│   ├── common/                  # Componentes comunes
│   └── ui/                      # Componentes de UI base
├── types/                       # Definiciones de TypeScript
│   └── delivery.ts              # Tipos para la app de delivery
├── constants/                   # Constantes de la aplicación
│   ├── Colors.ts                # Colores principales
│   └── delivery/                # Constantes específicas de delivery
│       └── colors.ts            # Paleta de colores Avocado
├── services/                    # Servicios y APIs
├── utils/                       # Utilidades y helpers
└── assets/                      # Recursos estáticos
    ├── images/                  # Imágenes
    └── fonts/                   # Fuentes
```

## 🎨 Paleta de Colores

### Colores Principales
- **Verde Primario**: `#4CAF50` - Color principal de la marca
- **Naranja Secundario**: `#FF9800` - Para elementos de acción
- **Púrpura Acento**: `#9C27B0` - Para elementos destacados

### Colores de Estado
- **Éxito**: `#4CAF50`
- **Advertencia**: `#FF9800`
- **Error**: `#F44336`
- **Info**: `#2196F3`

## 🚀 Cómo Empezar

### Prerrequisitos
- Node.js (versión 18 o superior)
- npm o yarn
- Expo CLI
- Dispositivo móvil con Expo Go o emulador

### Instalación
```bash
# Instalar dependencias
npm install

# Iniciar el servidor de desarrollo
npm start

# Para Android
npm run android

# Para iOS
npm run ios

# Para Web
npm run web
```

## 📱 Navegación

La aplicación utiliza **Expo Router** con navegación por tabs:

1. **🏠 Inicio**: Pantalla de bienvenida y promociones
2. **🍽️ Restaurantes**: Lista de restaurantes disponibles en Bacalar
3. **🛍️ Pedidos**: Historial y estado de pedidos
4. **👤 Perfil**: Configuración del usuario y direcciones

## 🛠️ Tecnologías Utilizadas

- **React Native**: Framework principal
- **Expo**: Plataforma de desarrollo
- **Expo Router**: Navegación basada en archivos
- **TypeScript**: Tipado estático
- **React Navigation**: Navegación nativa

## 📋 Próximos Pasos

### Fase 1: UX/UI (Actual)
- [x] Estructura base del proyecto
- [x] Navegación por tabs
- [x] Componentes base
- [x] Paleta de colores
- [ ] Diseño de pantallas principales
- [ ] Componentes de UI avanzados

### Fase 2: Funcionalidad
- [ ] Integración con API
- [ ] Gestión de estado (Redux/Zustand)
- [ ] Autenticación de usuarios
- [ ] Carrito de compras
- [ ] Sistema de pedidos

### Fase 3: Características Avanzadas
- [ ] Geolocalización
- [ ] Notificaciones push
- [ ] Pagos en línea
- [ ] Seguimiento de pedidos en tiempo real

## 🤝 Contribución

Este proyecto está en desarrollo activo. Para contribuir:

1. Fork el repositorio
2. Crea una rama para tu feature
3. Commit tus cambios
4. Push a la rama
5. Abre un Pull Request

## 📄 Licencia

Este proyecto es privado y está destinado para el uso en Bacalar, Quintana Roo.

---

**Desarrollado con ❤️ para Bacalar**
# Proyecto
primero instancia determinar 
