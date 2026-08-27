/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#111827',
    background: '#ffffff',
    backgroundElement: '#F3F4F6',
    backgroundSelected: '#FBEDE5',
    textSecondary: '#4B5563',
    tint: '#D87943',
    accent: '#D87943',
    accentPressed: '#C46430',
    accentSoft: '#FBEDE5',
    secondary: '#527575',
    border: '#E5E7EB',
    borderStrong: '#D1D5DB',
  },
  dark: {
    text: '#C1C1C1',
    background: '#121113',
    backgroundElement: '#222222',
    backgroundSelected: '#2E2018',
    textSecondary: '#888888',
    tint: '#E78A53',
    accent: '#E78A53',
    accentPressed: '#D87943',
    accentSoft: '#2E2018',
    secondary: '#5F8787',
    border: '#222222',
    borderStrong: '#333333',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-sans)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-sans)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
