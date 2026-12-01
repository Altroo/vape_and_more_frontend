import Image from 'next/image';
import Link from 'next/link';
import { duoCopy, duoPath, duoPrice } from '@/data/duoOffer';
import type { LanguageCode } from '@/data/translations';
import styles from './duoCatalogue.module.css';

export const DuoOfferIntro = ({ language, offerPage = false }: { language: LanguageCode; offerPage?: boolean }) => {
	const copy = duoCopy[language];
	const Heading = offerPage ? 'h1' : 'h2';
	return (
		<header className={styles.hero} aria-labelledby="duo-title">
			<div>
				<p className={styles.brand}>
					<bdi dir="ltr">Al Fakher</bdi>
				</p>
				<Heading id="duo-title">{copy.title}</Heading>
				<p className={styles.offerLine}>
					{copy.priceLead}{' '}
					<strong>
						<bdi dir="ltr">{duoPrice}</bdi>
					</strong>
				</p>
				{!offerPage && (
					<Link className={styles.action} href={duoPath}>
						{copy.choose}
						<span className={styles.arrow} aria-hidden="true">
							→
						</span>
					</Link>
				)}
			</div>
			<div className={styles.pair} aria-hidden="true">
				{['berry-blue', 'watermelon-cherry'].map((id) => (
					<Image
						key={id}
						src={`/assets/catalogue/al-fakher-8k/${id}.webp`}
						loading={offerPage ? 'eager' : 'lazy'}
						width={320}
						height={320}
						sizes="(max-width: 620px) 24vw, 180px"
						alt=""
					/>
				))}
			</div>
		</header>
	);
};
