import assert from 'node:assert/strict';
import test from 'node:test';
import { renderToStaticMarkup } from 'react-dom/server';
import { catalogues } from '@/data/catalogue';
import { languages, translations } from '@/data/translations';
import type { CatalogueBrand, CatalogueProduct } from '@/types/catalogue';
import { ProductCatalogue } from './productCatalogue';

test('catalogue cards display localized availability and offer ordering only for in-stock flavours', () => {
	for (const brand of Object.keys(catalogues) as CatalogueBrand[]) {
		const products: CatalogueProduct[] = catalogues[brand].products;
		for (const { code } of languages) {
			const html = renderToStaticMarkup(
				<ProductCatalogue brand={brand} language={code} phone="123" newYearOfferPhase="active" />,
			);
			const cards = html.match(/<article\b[^>]*>[\s\S]*?<\/article>/g) ?? [];
			assert.equal(cards.length, products.length);
			products.forEach((product, index) => {
				const card = cards[index];
				assert.ok(card.includes(`${product.id}.webp`), product.name);
				assert.equal(
					card.includes(`>${translations[code].catalog.outOfStock}</span>`),
					Boolean(product.outOfStock),
					product.name,
				);
				assert.equal(card.includes('href="https://wa.me/'), !product.outOfStock, product.name);
			});
		}
	}
});
