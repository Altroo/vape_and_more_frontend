import { adalyaProducts } from '@/data/adalyaCatalogue';
import { alFakher15kProducts } from '@/data/alFakher15kCatalogue';
import { alFakher25kProducts } from '@/data/alFakher25kCatalogue';
import { alFakherProducts } from '@/data/alFakherCatalogue';
import type { CatalogueBrand, CataloguePrice, CatalogueProduct } from '@/types/catalogue';

type CatalogueDefinition = {
	name: string;
	path: string;
	imageDirectory: string;
	products: CatalogueProduct[];
	price: CataloguePrice;
	newYearPrice?: CataloguePrice;
};

export const catalogues = {
	adalya: {
		name: 'Adalya 15K',
		path: '/catalogue/adalya',
		imageDirectory: 'adalya-15k',
		products: adalyaProducts,
		price: { current: '250 DH' },
	},
	'al-fakher-8k': {
		name: 'Al Fakher 8K',
		path: '/catalogue/al-fakher-8k',
		imageDirectory: 'al-fakher-8k',
		products: alFakherProducts,
		price: { current: '180 MAD' },
		newYearPrice: { current: '120 MAD', original: '180 MAD', discountPercent: 33 },
	},
	'al-fakher-15k': {
		name: 'Al Fakher 15K',
		path: '/catalogue/al-fakher-15k',
		imageDirectory: 'al-fakher-15k',
		products: alFakher15kProducts,
		price: { current: '200 DH', original: '230 DH' },
	},
	'al-fakher-25k': {
		name: 'Al Fakher 25K',
		path: '/catalogue/al-fakher-25k',
		imageDirectory: 'al-fakher-25k',
		products: alFakher25kProducts,
		price: { current: '250 DH' },
	},
} satisfies Record<CatalogueBrand, CatalogueDefinition>;

export const catalogueCopy = {
	fr: {
		intro: 'Découvrez nos collections et choisissez votre marque.',
		chooseBrand: 'Toutes les collections',
		open: 'Voir le catalogue',
	},
	en: {
		intro: 'Explore our collections and choose your brand.',
		chooseBrand: 'All collections',
		open: 'View catalogue',
	},
	es: {
		intro: 'Descubre nuestras colecciones y elige tu marca.',
		chooseBrand: 'Todas las colecciones',
		open: 'Ver catálogo',
	},
	ar: {
		intro: 'اكتشف تشكيلاتنا واختر علامتك التجارية المفضلة.',
		chooseBrand: 'جميع التشكيلات',
		open: 'اكتشف المنتجات',
	},
};
