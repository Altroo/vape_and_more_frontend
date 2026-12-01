import type { CatalogueProduct } from '@/types/catalogue';
import styles from './catalogue.module.css';

export type AlphabetRange = 'all' | CatalogueProduct['group'];

const alphabetFilters = [
	{ key: 'ag', label: 'A - G' },
	{ key: 'hm', label: 'H - M' },
	{ key: 'nz', label: 'N - Z' },
] as const;

export const normalizeSearch = (value: string) =>
	value
		.toLocaleLowerCase()
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.trim()
		.replace(/\s+/g, ' ');

export const SearchIcon = () => (
	<svg viewBox="0 0 24 24" aria-hidden="true">
		<circle cx="10.8" cy="10.8" r="6.8" />
		<path d="m16 16 4.5 4.5" />
	</svg>
);

export const CatalogueFilterButtons = ({
	value,
	onChange,
	label,
	allLabel,
	total,
}: {
	value: AlphabetRange;
	onChange: (range: AlphabetRange) => void;
	label: string;
	allLabel: string;
	total?: number;
}) => (
	<div className={styles.filters} role="group" aria-label={label}>
		<button type="button" aria-pressed={value === 'all'} onClick={() => onChange('all')}>
			{allLabel}
			{total !== undefined && <span>{total}</span>}
		</button>
		{alphabetFilters.map((filter) => (
			<button
				type="button"
				key={filter.key}
				aria-pressed={value === filter.key}
				onClick={() => onChange(filter.key)}
				dir="ltr"
			>
				{filter.label}
			</button>
		))}
	</div>
);
