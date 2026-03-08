export const APP_CONFIG = {
  name: 'MangaNoStore',
  description: 'Tu tienda de mangas favorita en Chile',
  version: '1.0.0'
} as const;

export const CATEGORIES = [
  { id: 'shonen', name: 'Shonen', slug: 'shonen', productCount: 156 },
  { id: 'shojo', name: 'Shojo', slug: 'shojo', productCount: 89 },
  { id: 'seinen', name: 'Seinen', slug: 'seinen', productCount: 67 },
] as const;