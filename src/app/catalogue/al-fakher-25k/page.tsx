import type { Metadata } from 'next';
import { VapeSite } from '@/components/vapeSite';
import { alFakher25kProducts } from '@/data/alFakher25kCatalogue';
import { fetchSiteContent } from '@/utils/siteApi';

export const metadata: Metadata = {
	title: 'Catalogue Al Fakher 25K - Vape & More',
	description: `Les ${alFakher25kProducts.length} arômes Al Fakher 25K, leurs photos et leurs descriptions.`,
};

export default async function AlFakher25kCataloguePage() {
	const siteContent = await fetchSiteContent();
	return <VapeSite siteContent={siteContent} catalogOnly catalogueSection="al-fakher-25k" />;
}
