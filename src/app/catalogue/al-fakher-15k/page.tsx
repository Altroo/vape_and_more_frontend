import type { Metadata } from 'next';
import { VapeSite } from '@/components/vapeSite';
import { alFakher15kProducts } from '@/data/alFakher15kCatalogue';
import { fetchSiteContent } from '@/utils/siteApi';

export const metadata: Metadata = {
	title: 'Catalogue Al Fakher 15K - Vape & More',
	description: `Les ${alFakher15kProducts.length} arômes Al Fakher 15K, leurs photos et leurs descriptions.`,
};

export default async function AlFakher15kCataloguePage() {
	const siteContent = await fetchSiteContent();
	return <VapeSite siteContent={siteContent} catalogOnly catalogueSection="al-fakher-15k" />;
}
