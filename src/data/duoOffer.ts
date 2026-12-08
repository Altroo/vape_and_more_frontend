import type { LanguageCode } from '@/data/translations';

export const duoPath = '/catalogue/duo-8k';
export const duoPriceAmount = 180;
export const duoPrice = `${duoPriceAmount} DH`;

export const duoCopy = {
	fr: {
		title: 'Offre Duo 8K',
		priceLead: 'Deux vapes pour',
		choose: 'Choisir mes saveurs',
		picker: 'Composez votre duo',
		instructions: 'Choisissez deux saveurs identiques ou différentes.',
		myDuo: 'Mon duo',
		slots: ['Première saveur', 'Deuxième saveur'],
		total: 'Total du duo',
		add: 'Ajouter {name} au duo',
		remove: 'Retirer {name}',
		progress: ['Ajoutez deux vapes pour commander.', 'Choisissez encore une saveur.', 'Votre duo est prêt.'],
		orderMessage: 'Bonjour, je souhaite commander le duo Al Fakher 8K à {price}.',
	},
	en: {
		title: '8K Duo Offer',
		priceLead: 'Two vapes for',
		choose: 'Choose my flavours',
		picker: 'Build your duo',
		instructions: 'Pick the same flavour twice or mix two flavours.',
		myDuo: 'My duo',
		slots: ['First flavour', 'Second flavour'],
		total: 'Duo total',
		add: 'Add {name} to the duo',
		remove: 'Remove {name}',
		progress: ['Add two vapes to order.', 'Choose one more flavour.', 'Your duo is ready.'],
		orderMessage: 'Hello, I would like to order the Al Fakher 8K duo for {price}.',
	},
	es: {
		title: 'Oferta Dúo 8K',
		priceLead: 'Dos vapeadores por',
		choose: 'Elegir mis sabores',
		picker: 'Crea tu dúo',
		instructions: 'Elige dos sabores iguales o diferentes.',
		myDuo: 'Mi dúo',
		slots: ['Primer sabor', 'Segundo sabor'],
		total: 'Total del dúo',
		add: 'Añadir {name} al dúo',
		remove: 'Quitar {name}',
		progress: ['Añade dos vapeadores para hacer tu pedido.', 'Elige un sabor más.', 'Tu dúo está listo.'],
		orderMessage: 'Hola, me gustaría pedir el dúo Al Fakher 8K por {price}.',
	},
	ar: {
		title: 'عرض ثنائي 8K',
		priceLead: 'جهازا فيب بسعر',
		choose: 'اختر النكهات',
		picker: 'كوّن عرضك الثنائي',
		instructions: 'اختر نكهتين متماثلتين أو مختلفتين.',
		myDuo: 'اختياري الثنائي',
		slots: ['النكهة الأولى', 'النكهة الثانية'],
		total: 'إجمالي العرض',
		add: 'أضف {name} إلى العرض',
		remove: 'إزالة {name}',
		progress: ['اختر جهازين لإتمام الطلب.', 'اختر نكهة أخرى.', 'طلبك الثنائي جاهز.'],
		orderMessage: 'مرحباً، أود طلب عرض Al Fakher 8K الثنائي بسعر {price}.',
	},
} satisfies Record<
	LanguageCode,
	{
		title: string;
		priceLead: string;
		choose: string;
		instructions: string;
		picker: string;
		myDuo: string;
		slots: [string, string];
		total: string;
		add: string;
		remove: string;
		progress: [string, string, string];
		orderMessage: string;
	}
>;

export const duoOrderMessage = (language: LanguageCode, first: string, second: string) =>
	[duoCopy[language].orderMessage.replace('{price}', duoPrice), `1. ${first}`, `2. ${second}`].join('\n');
