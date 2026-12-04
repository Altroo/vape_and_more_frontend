import type { LanguageCode } from '@/data/translations';

export type CatalogueBrand = 'adalya' | 'al-fakher-8k' | 'al-fakher-15k' | 'al-fakher-25k';

export type CataloguePrice = {
	current: string;
	original?: string;
	discountPercent?: number;
};

export type CatalogueProduct = {
	id: string;
	name: string;
	accent: string;
	outOfStock?: boolean;
	group: 'ag' | 'hm' | 'nz';
	descriptions: Record<LanguageCode, string>;
};
