import type { CatalogueProduct } from '@/types/catalogue';

export const alFakher25kProducts = [
	{
		id: 'blue-razz-lemonade',
		name: 'Blue Razz Lemonade',
		accent: '#a2c8f3',
		group: 'ag',
		descriptions: {
			fr: 'Blue Razz Lemonade associe des notes de framboise bleue à un goût de limonade. La saveur de baie s’accompagne d’une note d’agrumes acidulée.',
			en: 'Blue Razz Lemonade pairs blue raspberry notes with a lemonade-style element. Its profile combines a berry flavour with a tart citrus note.',
			es: 'Blue Razz Lemonade combina notas de frambuesa azul con un toque de limonada. El sabor a frutos del bosque se acompaña de una nota cítrica ácida.',
			ar: 'تمزج هذه النكهة بين توت العليق الأزرق وطعم الليمونادة. ترافق نكهة التوت لمسة حمضيات حامضة.',
		},
	},
	{
		id: 'cherry-fiesta',
		name: 'Cherry Fiesta',
		accent: '#f3adc4',
		group: 'ag',
		descriptions: {
			fr: 'Cherry Fiesta met en avant la cerise. Son goût de fruit rouge s’accompagne d’une note sucrée qui rappelle les bonbons.',
			en: 'Cherry Fiesta centres on cherry notes. Its profile combines a red-fruit flavour with a sweet, confectionery-style element.',
			es: 'Cherry Fiesta se centra en las notas de cereza. Su sabor a fruto rojo se acompaña de un toque dulce que recuerda a las golosinas.',
			ar: 'يغلب طعم الكرز على هذا المزيج. ترافق مذاق الفاكهة الحمراء لمسة حلوة تذكّر بالحلويات.',
		},
	},
	{
		id: 'cherry-fizz',
		name: 'Cherry Fizz',
		outOfStock: true,
		accent: '#d2b2ed',
		group: 'ag',
		descriptions: {
			fr: 'Cherry Fizz associe des notes de cerise à un goût de soda. Sa saveur de fruit rouge rappelle une boisson pétillante.',
			en: 'Cherry Fizz pairs cherry notes with a soda-style element. Its profile combines a red-fruit flavour with a fizzy-drink character.',
			es: 'Cherry Fizz combina notas de cereza con un toque de refresco. Su sabor a fruto rojo recuerda a una bebida con gas.',
			ar: 'تجمع هذه النكهة بين طعم الكرز ولمسة من الصودا. ويذكّر مذاق الفاكهة الحمراء بمشروب غازي.',
		},
	},
	{
		id: 'cool-mango',
		name: 'Cool Mango',
		accent: '#f4d778',
		group: 'ag',
		descriptions: {
			fr: 'Cool Mango associe des notes de mangue à une touche de fraîcheur. Le goût du fruit tropical se prolonge sur une finale fraîche.',
			en: 'Cool Mango pairs mango notes with a cooling element. Its profile combines a tropical fruit flavour with a cool finish.',
			es: 'Cool Mango combina notas de mango con un toque refrescante. El sabor de la fruta tropical deja un final fresco.',
			ar: 'تمزج هذه النكهة بين طعم المانجو ولمسة باردة. تترك نكهة الفاكهة الاستوائية إحساساً بالانتعاش في النهاية.',
		},
	},
	{
		id: 'hubba',
		name: 'Hubba',
		accent: '#f3adc4',
		group: 'hm',
		descriptions: {
			fr: 'Hubba rappelle le chewing-gum sucré, avec une légère note fruitée et un goût de confiserie.',
			en: 'Hubba features bubblegum notes with a light fruity element. Its profile combines a sweet gum flavour with a confectionery-style character.',
			es: 'Hubba presenta un sabor a chicle con una ligera nota afrutada. Su perfil recuerda a un chicle dulce con un toque de golosina.',
			ar: 'تقدم هذه النكهة مذاق العلكة مع لمسة فاكهية خفيفة. يجمع طعمها بين العلكة الحلوة وطابع الحلوى.',
		},
	},
	{
		id: 'lemon-lime',
		name: 'Lemon Lime',
		accent: '#a6dfc2',
		group: 'hm',
		descriptions: {
			fr: 'Lemon Lime associe des notes de citron jaune et de citron vert. Ces deux agrumes donnent à l’ensemble un caractère acidulé.',
			en: 'Lemon Lime combines lemon and lime notes. Its profile brings together two citrus elements with a tart character.',
			es: 'Lemon Lime combina notas de limón y lima. Los dos cítricos le aportan un carácter ácido.',
			ar: 'تجمع هذه النكهة بين الليمون الأصفر والليمون الأخضر. تمنحها الحمضيات مذاقاً حامضاً.',
		},
	},
	{
		id: 'lemon-lime-cherry-fizz',
		name: 'Lemon Lime Cherry Fizz',
		outOfStock: true,
		accent: '#d2b2ed',
		group: 'hm',
		descriptions: {
			fr: 'Lemon Lime Cherry Fizz associe le citron jaune, le citron vert et la cerise. Les notes d’agrumes et de fruit rouge rappellent un soda.',
			en: 'Lemon Lime Cherry Fizz combines lemon, lime and cherry notes. Its profile brings together citrus and red-fruit elements with a soda-style character.',
			es: 'Lemon Lime Cherry Fizz combina notas de limón, lima y cereza. Los matices cítricos y de fruto rojo recuerdan a un refresco.',
			ar: 'تمزج هذه النكهة بين الليمون الأصفر والليمون الأخضر والكرز. ويذكّر مزيج الحمضيات والفاكهة الحمراء بمشروب غازي.',
		},
	},
	{
		id: 'strawberry-punch',
		name: 'Strawberry Punch',
		accent: '#f3adc4',
		group: 'nz',
		descriptions: {
			fr: 'Strawberry Punch met en avant la fraise dans un profil de punch aux fruits. La saveur de fraise mêle des notes sucrées et acidulées.',
			en: 'Strawberry Punch features strawberry notes with a fruit-punch-style character. Its profile combines a berry element with sweet and tart notes.',
			es: 'Strawberry Punch destaca las notas de fresa en un perfil de ponche de frutas. El sabor a fresa combina notas dulces y ácidas.',
			ar: 'تبرز الفراولة في هذه النكهة التي تشبه كوكتيل الفواكه. يجمع طعم الفراولة بين الحلاوة والحموضة.',
		},
	},
] satisfies CatalogueProduct[];
