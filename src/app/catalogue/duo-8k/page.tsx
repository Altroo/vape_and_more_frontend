import type { Metadata } from 'next';
import { VapeSite } from '@/components/vapeSite';
import { duoPrice } from '@/data/duoOffer';
import { fetchSiteContent } from '@/utils/siteApi';

export const metadata: Metadata = {
	title: 'Offre Duo Al Fakher 8K - Vape & More',
	description: `Deux vapes Al Fakher 8K pour ${duoPrice}. Choisissez deux saveurs identiques ou différentes dans le catalogue.`,
};

export default async function DuoCataloguePage() {
	const siteContent = await fetchSiteContent();
	return <VapeSite siteContent={siteContent} catalogOnly catalogueSection="duo-8k" />;
}
