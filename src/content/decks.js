/**
 * @typedef {Object} Deck
 * @property {string} id
 * @property {string} name
 * @property {string[]} cards
 * @property {boolean} [custom] - whether this is a custom (user) deck
 */

/** @type {Deck} */
export const deck1 = {
	id: 'classic',
	name: 'Võ Lâm Cơ Bản',
	cards: ['Defend', 'Defend', 'Defend', 'Strike', 'Strike', 'Strike', 'Strike', 'Giang Long Thap Bat Chuong', 'Da Cau Bong Phap', 'Lang Ba Vi Bo', 'Vo Dang Truong Quyen', 'Hoa Son Kiem Phap', 'Nhat Duong Chi', 'Than Hanh Bach Bien'],
}

/** @type {Deck} */
export const deck2 = {
	id: 'one-of-each',
	name: 'Bách Gia Võ Học',
	cards: [
		'Adrenaline',
		'Bash',
		'Bludgeon',
		'Body Slam',
		'Clash',
		'Cleave',
		'Defend',
		'Flourish',
		'Intimidate',
		'Iron Wave',
		'Mask of the Faceless',
		'Pommel Strike',
		'Ritual Rain',
		'Soul Drain',
		'Strike',
		'Succube',
		'Sucker Punch',
		'Summer of Sam',
		'Terror',
		'Thunderclap',
		'Voodoo Gift',
	],
}
