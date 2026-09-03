import portfolio1 from '@/assets/software-dev.jpg';
import portfolio2 from '@/assets/branding.jpg';
import portfolio3 from '@/assets/ui_ux.jpg';
import portfolio4 from '@/assets/digital marketing.jpg';
import portfolio5 from '@/assets/bg-heroo.jpeg';
import portfolio6 from '@/assets/printing.jpg';

type ImportedImage = { src: string } | string;

const normalizeImage = (image: ImportedImage): string =>
	typeof image === 'string' ? image : image.src;

const images: Record<string, string> = {
	'portfolio-1.jpg': normalizeImage(portfolio1),
	'portfolio-2.jpg': normalizeImage(portfolio2),
	'portfolio-3.jpg': normalizeImage(portfolio3),
	'portfolio-4.jpg': normalizeImage(portfolio4),
	'portfolio-5.jpg': normalizeImage(portfolio5),
	'portfolio-6.jpg': normalizeImage(portfolio6),
};

export const getImage = (filename: string): string => images[filename] || '';
