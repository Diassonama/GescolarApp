import { Injectable, Inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';

export interface Theme {
  name: string;
  properties: any;
}

export const lightTheme: Theme = {
  name: 'light',
  properties: {
    '--color-primary': '#3b82f6', // blue-500
    '--color-primary-hover': '#2563eb', // blue-600
    '--color-background': '#f9fafb', // gray-50
    '--color-surface': '#ffffff', // white
    '--color-text-main': '#1f2937', // gray-800
    '--color-text-muted': '#6b7280', // gray-500
    '--color-border': '#e5e7eb', // gray-200
  }
};

export const darkTheme: Theme = {
  name: 'dark',
  properties: {
    '--color-primary': '#60a5fa', // blue-400
    '--color-primary-hover': '#3b82f6', // blue-500
    '--color-background': '#111827', // gray-900
    '--color-surface': '#1f2937', // gray-800
    '--color-text-main': '#f9fafb', // gray-50
    '--color-text-muted': '#9ca3af', // gray-400
    '--color-border': '#374151', // gray-700
  }
};

export const natureTheme: Theme = {
  name: 'nature',
  properties: {
    '--color-primary': '#10b981', // emerald-500
    '--color-primary-hover': '#059669', // emerald-600
    '--color-background': '#ecfdf5', // emerald-50
    '--color-surface': '#ffffff', // white
    '--color-text-main': '#064e3b', // emerald-900
    '--color-text-muted': '#059669', // emerald-600
    '--color-border': '#6ee7b7', // emerald-300
  }
};

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private active: Theme = lightTheme;
  private availableThemes: Theme[] = [lightTheme, darkTheme, natureTheme];

  constructor(@Inject(DOCUMENT) private document: Document) {
    this.applyTheme(lightTheme);
  }

  // Define um tema predeterminado
  setTheme(name: string) {
    const theme = this.availableThemes.find(t => t.name === name);
    if (theme) {
      this.active = theme;
      this.applyTheme(theme);
    }
  }

  // Este método permite aplicar variáveis diretamente de uma API/BD
  setCustomTheme(properties: { [key: string]: string }) {
    const customTheme: Theme = {
      name: 'custom-db-theme',
      properties: properties
    };
    this.active = customTheme;
    this.applyTheme(customTheme);
  }

  getAvailableThemes(): Theme[] {
    return this.availableThemes;
  }

  private applyTheme(theme: Theme) {
    Object.keys(theme.properties).forEach(property => {
      this.document.documentElement.style.setProperty(property, theme.properties[property]);
    });
    // Adiciona classe no root pro tailwind e outros estilos poderem ser mapeados caso necessário (ex: .dark-mode)
    this.document.documentElement.setAttribute('data-theme', theme.name);
  }
}
