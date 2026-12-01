import assert from 'node:assert/strict';
import test from 'node:test';
import { emptySiteContent, fallbackHeroImages, footerCopy, imagePathAliases } from './rawData';
import { languages } from './translations';

test('localized footer data covers every supported language', () => {
	for (const { code } of languages) {
		assert.ok(footerCopy[code]);
	}
});

test('fallback site data points to available content', () => {
	assert.ok(fallbackHeroImages.length > 0);
	assert.equal(emptySiteContent.defaultLang, 'fr');
	assert.equal(imagePathAliases['/assets/promos/DUO PACK + DRINK.png'], '/assets/promos/duo_pack_drink.png');
});
