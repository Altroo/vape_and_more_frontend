import type { LanguageCode } from '@/data/translations';
import type { SiteContent } from '@/types/site';

export const ageStorageKey = 'vape_more_age_verified_until';
export const langStorageKey = 'vape_more_lang';
export const preferencesEvent = 'vape-more-preferences-change';

export const instagramUrl = 'https://www.instagram.com/vapeandmore.official/';
export const fallbackHeroImages = [
	{ key: 'fallback-1', image: '/assets/hero-rectif-022.png', alt: '', sort_order: 1 },
	{ key: 'fallback-2', image: '/assets/photo-02.png', alt: '', sort_order: 2 },
	{ key: 'fallback-3', image: '/assets/hero-bg-02.png', alt: '', sort_order: 3 },
];

export const footerCopy = {
	fr: {
		navigation: 'Navigation',
		brands: 'Nos marques',
		contact: 'Contact',
		city: 'Casablanca, Maroc',
		newsletterTitle: 'Rejoignez notre newsletter',
		newsletterLabel: 'Adresse e-mail',
		newsletterPlaceholder: 'Votre e-mail',
		newsletterJoin: 'Rejoindre',
		newsletterSuccess: "Merci. Votre demande d'inscription est prête à être envoyée.",
		newsletterError: 'Veuillez entrer une adresse e-mail valide.',
		newsletterSubject: 'Inscription newsletter Vape & More',
		newsletterBody: 'Bonjour, veuillez ajouter cette adresse à la newsletter Vape & More : {email}',
		rights: '© 2026 Vape & More — Tous droits réservés',
	},
	ar: {
		navigation: 'روابط الموقع',
		brands: 'علاماتنا التجارية',
		contact: 'تواصل معنا',
		city: 'الدار البيضاء، المغرب',
		newsletterTitle: 'اشترك في نشرتنا البريدية',
		newsletterLabel: 'البريد الإلكتروني',
		newsletterPlaceholder: 'أدخل بريدك الإلكتروني',
		newsletterJoin: 'اشترك',
		newsletterSuccess: 'تم تجهيز رسالة الاشتراك. يرجى إرسالها من تطبيق البريد الإلكتروني.',
		newsletterError: 'يرجى إدخال عنوان بريد إلكتروني صالح.',
		newsletterSubject: 'طلب اشتراك في نشرة Vape & More البريدية',
		newsletterBody: 'مرحباً، أرغب في الاشتراك في نشرة Vape & More البريدية باستخدام هذا العنوان: {email}',
		rights: '© 2026 Vape & More — جميع الحقوق محفوظة',
	},
	en: {
		navigation: 'Navigation',
		brands: 'Brands',
		contact: 'Contact',
		city: 'Casablanca, Morocco',
		newsletterTitle: 'Join our newsletter',
		newsletterLabel: 'Email address',
		newsletterPlaceholder: 'Your email',
		newsletterJoin: 'Join',
		newsletterSuccess: 'Thank you. Your subscription request is ready to send.',
		newsletterError: 'Please enter a valid e-mail address.',
		newsletterSubject: 'Vape & More newsletter subscription',
		newsletterBody: 'Hello, please add this e-mail address to the Vape & More newsletter: {email}',
		rights: '© 2026 Vape & More — All rights reserved',
	},
	es: {
		navigation: 'Navegación',
		brands: 'Marcas',
		contact: 'Contacto',
		city: 'Casablanca, Marruecos',
		newsletterTitle: 'Únete a nuestra newsletter',
		newsletterLabel: 'Correo electrónico',
		newsletterPlaceholder: 'Tu e-mail',
		newsletterJoin: 'Suscribirme',
		newsletterSuccess: 'Gracias. Tu solicitud de suscripción está lista para enviarse.',
		newsletterError: 'Introduce un e-mail válido.',
		newsletterSubject: 'Suscripción newsletter Vape & More',
		newsletterBody: 'Hola, por favor añade este e-mail a la newsletter de Vape & More: {email}',
		rights: '© 2026 Vape & More — Todos los derechos reservados',
	},
} satisfies Record<LanguageCode, Record<string, string>>;

export const imagePathAliases: Record<string, string> = {
	'/assets/promos/DUO PACK + DRINK.png': '/assets/promos/duo_pack_drink.png',
};

export const emptySiteContent: SiteContent = {
	phone: '212764375156',
	email: 'contact@vape-and-more.ma',
	defaultLang: 'fr',
	counts: {
		officialBrands: 0,
		officialShops: 0,
	},
	heroImages: [],
	brands: [],
	shops: [],
	promotionPacks: [],
	catalog: [],
};
