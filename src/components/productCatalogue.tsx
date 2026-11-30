'use client';

import { type CSSProperties, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { catalogues } from '@/data/catalogue';
import { translations, type LanguageCode } from '@/data/translations';
import type { CatalogueBrand, CataloguePrice, CatalogueProduct } from '@/types/catalogue';
import type { NewYearOfferPhase } from '@/utils/newYearOffer';
import { WhatsAppOrderButton } from '@/components/whatsAppOrderButton';
import { CatalogueNavigation } from '@/components/catalogueNavigation';
import styles from './catalogue.module.css';

const alphabetFilters = [
	{ key: 'ag', label: 'A - G' },
	{ key: 'hm', label: 'H - M' },
	{ key: 'nz', label: 'N - Z' },
] as const;

const normalize = (value: string) =>
	value
		.toLocaleLowerCase()
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.trim();

const SearchIcon = () => (
	<svg viewBox="0 0 24 24" aria-hidden="true">
		<circle cx="10.8" cy="10.8" r="6.8" />
		<path d="m16 16 4.5 4.5" />
	</svg>
);

const ExpandIcon = () => (
	<svg viewBox="0 0 24 24" aria-hidden="true">
		<path d="M7 17 17 7M7 7h10v10" />
	</svg>
);

export const ProductCatalogue = ({
	language,
	phone,
	brand,
	newYearOfferPhase,
}: {
	language: LanguageCode;
	phone: string;
	brand: CatalogueBrand;
	newYearOfferPhase: NewYearOfferPhase;
}) => {
	const catalogue = catalogues[brand];
	const products: CatalogueProduct[] = catalogue.products;
	const newYearPrice = 'newYearPrice' in catalogue ? catalogue.newYearPrice : undefined;
	const { current, original, discountPercent }: CataloguePrice =
		newYearOfferPhase === 'ended' ? catalogue.price : (newYearPrice ?? catalogue.price);
	const { catalog: copy, common, hero } = translations[language];
	const priceDisplay = (
		<div className={styles.price} role="group" aria-label={common.price}>
			{original && (
				<div className={styles.originalPrice}>
					<span>{copy.originalPrice}</span>
					<del dir="ltr">{original}</del>
				</div>
			)}
			<strong dir="ltr" aria-label={original ? `${copy.promotionalPrice}: ${current}` : undefined}>
				{current}
			</strong>
			{newYearPrice && newYearOfferPhase === 'upcoming' && (
				<span className={styles.priceSchedule}>{hero.countdown.startsOn}</span>
			)}
		</div>
	);
	const promotionBadge = discountPercent ? (
		<span className={styles.discountBadge} dir="ltr">
			-{discountPercent} %
		</span>
	) : null;
	const orderButton = (name: string) => {
		const productName = `${catalogue.name} - ${name}`;
		return (
			<WhatsAppOrderButton
				phone={phone}
				message={copy.whatsappMessage.replace('{product}', productName)}
				label={copy.order}
				ariaLabel={`${common.whatsappOrder}: ${productName}`}
				className={styles.orderButton}
			/>
		);
	};
	const [query, setQuery] = useState('');
	const [activeFilter, setActiveFilter] = useState('all');
	const [currentPhoto, setCurrentPhoto] = useState(0);
	const [isPhotoOpen, setIsPhotoOpen] = useState(false);
	const searchRef = useRef<HTMLInputElement>(null);
	const dialogRef = useRef<HTMLDialogElement>(null);
	const total = products.length;
	const filteredProducts = products.filter(
		(product) =>
			(activeFilter === 'all' || product.group === activeFilter) &&
			normalize(`${product.name} ${product.descriptions[language]}`).includes(normalize(query)),
	);
	const selectedProduct = products[currentPhoto];
	const photoAlt = (name: string) => copy.imageAlt.replace('{brand}', catalogue.name).replace('{product}', name);
	const resultStatus = copy.resultStatus
		.replace('{count}', String(filteredProducts.length))
		.replace('{total}', String(total));

	useEffect(() => {
		const focusSearch = (event: KeyboardEvent) => {
			const target = event.target;
			if (
				isPhotoOpen ||
				event.key !== '/' ||
				event.ctrlKey ||
				event.metaKey ||
				event.altKey ||
				(target instanceof HTMLElement && (target.matches('input, textarea, select') || target.isContentEditable))
			)
				return;
			event.preventDefault();
			searchRef.current?.focus();
		};
		window.addEventListener('keydown', focusSearch);
		return () => window.removeEventListener('keydown', focusSearch);
	}, [isPhotoOpen]);

	useEffect(() => {
		if (!isPhotoOpen) return;
		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = 'hidden';
		return () => {
			document.body.style.overflow = previousOverflow;
		};
	}, [isPhotoOpen]);

	const openPhoto = (index: number) => {
		setCurrentPhoto(index);
		dialogRef.current?.showModal();
		setIsPhotoOpen(true);
	};
	const changePhoto = (offset: number) => setCurrentPhoto((index) => (index + offset + total) % total);
	const closePhoto = () => dialogRef.current?.close();
	const resetSearch = () => {
		setQuery('');
		setActiveFilter('all');
		searchRef.current?.focus();
	};

	return (
		<main className={styles.main}>
			<section className={styles.section} id="catalogue" aria-labelledby="catalogue-title">
				<div className={styles.wrap}>
					<div className={styles.intro}>
						<div>
							<p className={styles.eyebrow}>
								<bdi dir="ltr">VAPE & MORE</bdi> <span aria-hidden="true">/</span> {copy.kicker}
							</p>
							<h1 id="catalogue-title" className={styles.title}>
								{copy.kicker}
							</h1>
							<h2 className={styles.brandTitle}>
								<bdi dir="ltr">{catalogue.name}</bdi>
							</h2>
							<p className={styles.introDescription}>
								{copy.intro.split('{brand}')[0]}
								<bdi dir="ltr">{catalogue.name}</bdi>
								{copy.intro.split('{brand}')[1]}
							</p>
						</div>
						<div className={styles.edition}>
							<p className={styles.eyebrow}>
								{copy.index} <ExpandIcon />
							</p>
							<strong>
								{total}
								<span>{copy.references}</span>
							</strong>
						</div>
					</div>
					<CatalogueNavigation language={language} brand={brand} />

					<div className={styles.heading}>
						<div>
							<p className={styles.eyebrow}>{copy.collection}</p>
							<h2>
								{copy.allFlavours}
								<span>{filteredProducts.length}</span>
							</h2>
						</div>
						<label className={styles.search}>
							<SearchIcon />
							<span className={styles.srOnly}>{copy.search}</span>
							<input
								ref={searchRef}
								type="search"
								dir="auto"
								placeholder={copy.searchPlaceholder}
								autoComplete="off"
								value={query}
								onChange={(event) => setQuery(event.target.value)}
							/>
							<kbd aria-hidden="true">/</kbd>
						</label>
					</div>
					<div className={styles.controls}>
						<div className={styles.filters} role="group" aria-label={copy.filterLabel}>
							<button type="button" aria-pressed={activeFilter === 'all'} onClick={() => setActiveFilter('all')}>
								{copy.all}
								<span>{total}</span>
							</button>
							{alphabetFilters.map((filter) => (
								<button
									type="button"
									key={filter.key}
									aria-pressed={activeFilter === filter.key}
									onClick={() => setActiveFilter(filter.key)}
									dir="ltr"
								>
									{filter.label}
								</button>
							))}
						</div>
						<p className={styles.hint}>
							<ExpandIcon />
							{copy.photoHint}
						</p>
					</div>

					{filteredProducts.length > 0 ? (
						<div className={styles.grid}>
							{filteredProducts.map((product, index) => {
								const productIndex = products.indexOf(product);
								return (
									<article
										className={styles.card}
										key={product.id}
										style={{ '--product-accent': product.accent } as CSSProperties}
									>
										<button
											className={styles.photo}
											type="button"
											aria-label={copy.enlarge.replace('{product}', product.name)}
											onClick={() => openPhoto(productIndex)}
										>
											<Image
												src={`/assets/catalogue/${catalogue.imageDirectory}/${product.id}.webp`}
												alt={photoAlt(product.name)}
												width={1254}
												height={1254}
												loading={index < 4 ? 'eager' : 'lazy'}
											/>
											{promotionBadge}
											<span
												className={
													discountPercent ? `${styles.number} ${styles.numberWithDiscount}` : styles.number
												}
												aria-hidden="true"
											>
												{String(productIndex + 1).padStart(2, '0')}
											</span>
											<span className={styles.expand} aria-hidden="true">
												<ExpandIcon />
											</span>
										</button>
										<div className={styles.info}>
											<p className={styles.meta}>
												<bdi dir="ltr">{catalogue.name}</bdi>
											</p>
											<h3>
												<bdi dir="ltr">{product.name}</bdi>
											</h3>
											<p className={styles.description}>{product.descriptions[language]}</p>
											{priceDisplay}
											{orderButton(product.name)}
										</div>
									</article>
								);
							})}
						</div>
					) : (
						<div className={styles.empty}>
							<SearchIcon />
							<h3>{copy.emptyTitle}</h3>
							<p>{copy.emptyCopy}</p>
							<button type="button" onClick={resetSearch}>
								{copy.reset.replace('{total}', String(total))}
							</button>
						</div>
					)}
					<p className={styles.srOnly} role="status" aria-live="polite">
						{resultStatus}
					</p>
					<div className={styles.end}>
						<span />
						<bdi dir="ltr">{catalogue.name}</bdi> / {total} {copy.references}
						<span />
					</div>
				</div>
			</section>

			<dialog
				ref={dialogRef}
				className={styles.dialog}
				aria-labelledby="catalogue-photo-title"
				onClose={() => setIsPhotoOpen(false)}
				onClick={(event) => {
					if (event.target !== event.currentTarget) return;
					const bounds = event.currentTarget.getBoundingClientRect();
					if (
						event.clientX < bounds.left ||
						event.clientX > bounds.right ||
						event.clientY < bounds.top ||
						event.clientY > bounds.bottom
					)
						closePhoto();
				}}
				onKeyDown={(event) => {
					if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
						event.preventDefault();
						const offset = event.key === 'ArrowRight' ? 1 : -1;
						changePhoto(language === 'ar' ? -offset : offset);
					}
				}}
			>
				<div className={styles.dialogContent}>
					<button
						className={discountPercent ? `${styles.close} ${styles.closeWithDiscount}` : styles.close}
						type="button"
						aria-label={copy.close}
						onClick={closePhoto}
					>
						<svg viewBox="0 0 24 24" aria-hidden="true">
							<path d="m6 6 12 12M6 18 18 6" />
						</svg>
					</button>
					<div className={styles.dialogPhoto}>
						<Image
							src={`/assets/catalogue/${catalogue.imageDirectory}/${selectedProduct.id}.webp`}
							alt={photoAlt(selectedProduct.name)}
							width={1254}
							height={1254}
						/>
						{promotionBadge}
					</div>
					<div className={styles.dialogDetails}>
						<p className={styles.eyebrow}>
							<bdi dir="ltr">{catalogue.name}</bdi>
						</p>
						<h2 id="catalogue-photo-title">
							<bdi dir="ltr">{selectedProduct.name}</bdi>
						</h2>
						<p className={styles.description}>{selectedProduct.descriptions[language]}</p>
						{priceDisplay}
						{orderButton(selectedProduct.name)}
						<span className={styles.dialogNumber}>
							<bdi dir="ltr">
								{String(currentPhoto + 1).padStart(2, '0')} / {total}
							</bdi>
						</span>
					</div>
					<div className={styles.dialogNavigation}>
						<button type="button" onClick={() => changePhoto(-1)}>
							{copy.previous}
						</button>
						<span>{copy.keyboardHint}</span>
						<button type="button" onClick={() => changePhoto(1)}>
							{copy.next}
						</button>
					</div>
				</div>
			</dialog>
		</main>
	);
};
