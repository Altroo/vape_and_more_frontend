'use client';

import { useRef, useState, type CSSProperties } from 'react';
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
	const [summaryOpen, setSummaryOpen] = useState(false);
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
		if (count === 1) {
			setSummaryOpen(false);
			search.current?.focus();
		} else slots.current?.querySelector('button')?.focus();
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
			<div className={styles.page}>
				<div className={catalogueStyles.wrap}>
					<div className={styles.navigation}>
						<CatalogueNavigation language={language} brand="duo-8k" />
					</div>
					<DuoOfferIntro language={language} offerPage />
					<div className={styles.layout} id="duo-flavours">
						<div role="region" aria-labelledby="flavours-title" className={styles.picker}>
							<div className={styles.pickerHeading}>
								<h2 className={styles.heading} id="flavours-title">
									{copy.picker}
								</h2>
								<span className={styles.results} role="status">
									<span className={catalogueStyles.srOnly}>{common.flavors} </span>
									<bdi dir="ltr">
										{matches.length}
										{matches.length !== catalogue.products.length && ` / ${catalogue.products.length}`}
									</bdi>
								</span>
							</div>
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
								/>
							</div>

							{matches.length ? (
								<div className={styles.grid}>
									{matches.map((product) => {
										const quantity = selection.filter((item) => item.id === product.id).length;
										return (
											<button
												key={product.id}
												type="button"
												className={styles.flavour}
												style={{ '--flavour-accent': product.accent } as CSSProperties}
												data-selected={quantity > 0}
												aria-disabled={ready}
												onClick={() => add(product)}
												aria-label={
													(ready ? product.name : copy.add.replace('{name}', product.name)) +
													(quantity ? ` ×${quantity}` : '')
												}
											>
												<span className={styles.thumb}>
													<Image src={photo(product)} width={96} height={96} sizes="76px" alt="" />
													{quantity > 0 && (
														<span className={styles.quantity} dir="ltr">
															×{quantity}
														</span>
													)}
												</span>
												<bdi className={styles.name} dir="ltr">
													{product.name}
												</bdi>
												<span className={styles.add} aria-hidden="true">
													{ready ? (quantity ? '✓' : '') : '+'}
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
						</div>
						<aside className={styles.summary} id="my-duo" aria-label={copy.myDuo} data-open={summaryOpen}>
							<div className={styles.dock}>
								<button
									className={styles.toggle}
									type="button"
									aria-expanded={summaryOpen}
									aria-controls="duo-details"
									onClick={() => setSummaryOpen((open) => !open)}
								>
									<span className={styles.chevron} aria-hidden="true" />
									<span>
										{copy.myDuo}
										<small dir="ltr" aria-live="polite" aria-atomic="true">
											{count} / 2{ready && !summaryOpen && ` · ${duoPrice}`}
										</small>
									</span>
								</button>
								{ready && !summaryOpen ? order : <strong dir="ltr">{duoPrice}</strong>}
							</div>
							<div className={styles.details} id="duo-details">
								<div className={styles.summaryHeading}>
									<h2 id="my-duo-title">{copy.myDuo}</h2>
									<span dir="ltr">{count} / 2</span>
								</div>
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
							</div>
						</aside>
					</div>
				</div>
			</div>
		</main>
	);
};
