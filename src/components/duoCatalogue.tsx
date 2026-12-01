'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { catalogues } from '@/data/catalogue';
import { duoCopy, duoOrderMessage, duoPrice } from '@/data/duoOffer';
import { translations, type LanguageCode } from '@/data/translations';
import type { CatalogueProduct } from '@/types/catalogue';
import { CatalogueFilterButtons, normalizeSearch, SearchIcon, type AlphabetRange } from './catalogueFilters';
import { CatalogueNavigation } from './catalogueNavigation';
import { DuoOfferIntro } from './duoOfferIntro';
import { WhatsAppOrderButton } from './whatsAppOrderButton';
import catalogueStyles from './catalogue.module.css';
import styles from './duoCatalogue.module.css';

const catalogue = catalogues['al-fakher-8k'];
const photo = (product: CatalogueProduct) => `/assets/catalogue/${catalogue.imageDirectory}/${product.id}.webp`;

export const DuoCatalogue = ({ language, phone }: { language: LanguageCode; phone: string }) => {
	const copy = duoCopy[language];
	const { catalog, common } = translations[language];
	const [query, setQuery] = useState('');
	const [range, setRange] = useState<AlphabetRange>('all');
	const [selection, setSelection] = useState<CatalogueProduct[]>([]);
	const search = useRef<HTMLInputElement>(null);
	const slots = useRef<HTMLOListElement>(null);
	const count = selection.length;
	const ready = count === 2;
	const needle = normalizeSearch(query);
	const matches = catalogue.products.filter(
		(product) => (range === 'all' || product.group === range) && normalizeSearch(product.name).includes(needle),
	);
	const add = (product: CatalogueProduct) => {
		setSelection((previous) => (previous.length < 2 ? [...previous, product] : previous));
	};
	const remove = (index: number) => {
		setSelection((previous) => previous.filter((_, i) => i !== index));
		if (count === 1) search.current?.focus();
		else slots.current?.querySelector('button')?.focus();
	};
	const resetFilters = () => {
		setQuery('');
		setRange('all');
		search.current?.focus();
	};
	const order = ready && (
		<WhatsAppOrderButton
			phone={phone}
			label={common.whatsappOrder}
			className={styles.order}
			message={duoOrderMessage(language, selection[0].name, selection[1].name)}
		/>
	);
	return (
		<main className={catalogueStyles.main}>
			<div className={catalogueStyles.section}>
				<div className={catalogueStyles.wrap}>
					<CatalogueNavigation language={language} brand="duo-8k" />
					<DuoOfferIntro language={language} offerPage />
					<div className={styles.layout} id="duo-flavours">
						<section aria-labelledby="flavours-title">
							<h2 className={styles.heading} id="flavours-title">
								{catalog.allFlavours}
							</h2>
							<p className={styles.instructions}>{copy.instructions}</p>
							<div className={styles.toolbar}>
								<label className={catalogueStyles.search}>
									<SearchIcon />
									<span className={catalogueStyles.srOnly}>{catalog.search}</span>
									<input
										type="search"
										ref={search}
										dir="auto"
										placeholder={catalog.searchPlaceholder}
										value={query}
										onChange={(event) => setQuery(event.target.value)}
									/>
								</label>
								<CatalogueFilterButtons
									value={range}
									onChange={setRange}
									label={catalog.filterLabel}
									allLabel={catalog.all}
									total={catalogue.products.length}
								/>
							</div>
							<p className={styles.results} role="status">
								{common.flavors}{' '}
								<bdi dir="ltr">
									{matches.length} / {catalogue.products.length}
								</bdi>
							</p>
							{matches.length ? (
								<div className={styles.grid}>
									{matches.map((product) => {
										const quantity = selection.filter((item) => item.id === product.id).length;
										return (
											<button
												key={product.id}
												type="button"
												className={styles.flavour}
												data-selected={quantity > 0}
												aria-disabled={ready}
												onClick={() => add(product)}
												aria-label={
													(ready ? product.name : copy.add.replace('{name}', product.name)) +
													(quantity ? ` ×${quantity}` : '')
												}
											>
												<Image
													src={photo(product)}
													width={260}
													height={260}
													sizes="(max-width: 600px) 38vw, 170px"
													alt=""
												/>
												{quantity > 0 && (
													<span className={styles.quantity} dir="ltr">
														×{quantity}
													</span>
												)}
												<span className={styles.caption}>
													<bdi dir="ltr">{product.name}</bdi>
													<span aria-hidden="true">{quantity ? '✓' : '+'}</span>
												</span>
											</button>
										);
									})}
								</div>
							) : (
								<div className={catalogueStyles.empty}>
									<h3>{catalog.emptyTitle}</h3>
									<p>{catalog.emptyCopy}</p>
									<button type="button" onClick={resetFilters}>
										{catalog.reset.replace('{total}', String(catalogue.products.length))}
									</button>
								</div>
							)}
						</section>
						<aside className={styles.summary} id="my-duo" aria-labelledby="my-duo-title">
							<header>
								<h2 id="my-duo-title">{copy.myDuo}</h2>
								<span dir="ltr">{count} / 2</span>
							</header>
							<ol ref={slots} className={styles.slots}>
								{copy.slots.map((placeholder, index) => {
									const product = selection[index];
									return (
										<li key={index}>
											{product ? (
												<>
													<Image src={photo(product)} width={48} height={48} alt="" />
													<bdi dir="ltr">{product.name}</bdi>
													<button
														type="button"
														aria-label={`${copy.remove.replace('{name}', product.name)} (${index + 1})`}
														onClick={() => remove(index)}
													>
														×
													</button>
												</>
											) : (
												<>
													<span className={styles.slotNumber}>{index + 1}</span>
													<span>{placeholder}</span>
												</>
											)}
										</li>
									);
								})}
							</ol>
							<p className={styles.total}>
								{copy.total}
								<strong dir="ltr">{duoPrice}</strong>
							</p>
							{order || (
								<button type="button" className={styles.disabledOrder} disabled>
									{common.whatsappOrder}
								</button>
							)}
							<p className={styles.help} role="status">
								{copy.progress[count]}
							</p>
						</aside>
					</div>
					{count > 0 && (
						<div className={styles.mobileBar}>
							<span>
								<strong dir="ltr">{duoPrice}</strong>
								<small dir="ltr">{count} / 2</small>
							</span>
							{order || (
								<a className={styles.action} href="#my-duo">
									{copy.view}
								</a>
							)}
						</div>
					)}
				</div>
			</div>
		</main>
	);
};
