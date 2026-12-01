import type { Metadata } from 'next';
import { VapeSite } from '@/components/vapeSite';
import { fetchSiteContent } from '@/utils/siteApi';

export const metadata: Metadata = {
	title: 'Catalogue - Vape & More',
	description: 'Découvrez les collections Adalya et Al Fakher et composez votre offre Duo Al Fakher 8K à 200 DH.',
};

const CataloguePage = async () => {
	const siteContent = await fetchSiteContent();
	return <VapeSite siteContent={siteContent} catalogOnly />;
};

export default CataloguePage;
