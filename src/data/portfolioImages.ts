// src/data/portfolioImages.ts
// Dynamically import all jpg images from the assets folder using Vite's import.meta.glob

const images = import.meta.glob('@/assets/*.jpg', { eager: true, import: 'default' }) as Record<string, string>;

export const getImage = (filename: string) => images[`/src/assets/${filename}`];
