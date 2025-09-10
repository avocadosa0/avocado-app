/**
 * Colores para la aplicación Avocado - Delivery en Bacalar
 * Integra los colores de la marca con soporte para modo claro y oscuro
 */

import { AvocadoColors } from './delivery/colors';

const tintColorLight = AvocadoColors.primary.green;
const tintColorDark = AvocadoColors.primary.lightGreen;

export const Colors = {
  light: {
    text: AvocadoColors.text.primary,
    background: AvocadoColors.background.light,
    tint: tintColorLight,
    icon: AvocadoColors.text.secondary,
    tabIconDefault: AvocadoColors.text.secondary,
    tabIconSelected: tintColorLight,
    // Colores adicionales para Avocado
    primary: AvocadoColors.primary.green,
    secondary: AvocadoColors.secondary.orange,
    accent: AvocadoColors.accent.purple,
    success: AvocadoColors.status.success,
    warning: AvocadoColors.status.warning,
    error: AvocadoColors.status.error,
    info: AvocadoColors.status.info,
  },
  dark: {
    text: AvocadoColors.text.light,
    background: AvocadoColors.background.dark,
    tint: tintColorDark,
    icon: AvocadoColors.neutral.gray,
    tabIconDefault: AvocadoColors.neutral.gray,
    tabIconSelected: tintColorDark,
    // Colores adicionales para Avocado
    primary: AvocadoColors.primary.lightGreen,
    secondary: AvocadoColors.secondary.lightOrange,
    accent: AvocadoColors.accent.lightPurple,
    success: AvocadoColors.status.success,
    warning: AvocadoColors.status.warning,
    error: AvocadoColors.status.error,
    info: AvocadoColors.status.info,
  },
};
