import assert from 'node:assert/strict';
import test from 'node:test';
import { renderToStaticMarkup } from 'react-dom/server';
import { catalogues } from '@/data/catalogue';
import { duoCopy, duoOrderMessage, duoPath } from '@/data/duoOffer';
import { languages } from '@/data/translations';
import { CatalogueOverview } from './catalogueOverview';
import { DuoCatalogue } from './duoCatalogue';

test('the catalogue links to the duo and offers all 8K flavours before an order is available', () => {
	for (const { code } of languages) {
		const overview = renderToStaticMarkup(<CatalogueOverview language={code} />);
		assert.ok(overview.includes(`href="${duoPath}"`));
		const offer = renderToStaticMarkup(<DuoCatalogue language={code} phone="123" />);
		for (const product of catalogues['al-fakher-8k'].products) {
			assert.ok(offer.includes(duoCopy[code].add.replace('{name}', product.name)));
		}
		assert.ok(offer.includes('200 DH'));
		assert.ok(!offer.includes('https://wa.me/'));
	}
});

test('the duo order preserves both slots in order, including repeated flavours, at the bundle price', () => {
	for (const { code } of languages) {
		for (const second of ['Berry Blue', 'Watermelon Cherry']) {
			const [offer, firstSlot, secondSlot] = duoOrderMessage(code, 'Berry Blue', second).split('\n');
			assert.ok(offer.includes('200 DH'));
			assert.deepEqual([firstSlot, secondSlot], ['1. Berry Blue', `2. ${second}`]);
		}
	}
});
