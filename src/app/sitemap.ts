import type { MetadataRoute } from 'next';
import { duoPath } from '@/data/duoOffer';
import { catalogues } from '@/data/catalogue';

export const dynamic = 'force-dynamic';

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://vape-and-more.ma').replace(/\/$/, '');

const toUrl = (path: string) => `${siteUrl}${path}`;

const sitemap = async (): Promise<MetadataRoute.Sitemap> => {
	const lastModified = new Date();

	return [
		{
			url: toUrl('/'),
			lastModified,
			changeFrequency: 'weekly',
			priority: 1,
		},
		{
			url: toUrl('/catalogue'),
			lastModified,
			changeFrequency: 'weekly',
			priority: 0.8,
		},
		...[duoPath, ...Object.values(catalogues).map(({ path }) => path)].map((path) => ({
			url: toUrl(path),
			lastModified,
			changeFrequency: 'weekly' as const,
			priority: 0.8,
		})),
	];
};

export default sitemap;
