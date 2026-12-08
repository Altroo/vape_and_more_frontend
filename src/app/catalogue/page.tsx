import type { Metadata } from 'next';
import { VapeSite } from '@/components/vapeSite';
import { duoPrice } from '@/data/duoOffer';
import { fetchSiteContent } from '@/utils/siteApi';

export const metadata: Metadata = {
	title: 'Catalogue - Vape & More',
	description: `Découvrez les collections Adalya et Al Fakher et composez votre offre Duo Al Fakher 8K à ${duoPrice}.`,
};

const CataloguePage = async () => {
	const siteContent = await fetchSiteContent();
	return <VapeSite siteContent={siteContent} catalogOnly />;
};

export default CataloguePage;
