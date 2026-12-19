// List of filenames from /src/content/cards/*.js
const cardIndex = [
	'adrenaline',
	'bash',
	'bludgeon',
	'body-slam',
	'clash',
	'cleave',
	'defend',
	'flourish',
	'intimidate',
	'iron-wave',
	'mask-of-the-faceless',
	'pommel-strike',
	'ritual-rain',
	'soul-drain',
	'strike',
	'succube',
	'sucker-punch',
	'summer-of-sam',
	'terror',
	'thunderclap',
	'voodoo-gift',
	'giang-long-thap-bat-chuong',
	'da-cau-bong-phap',
	'cuu-am-chan-kinh',
	'lang-ba-vi-bo',
	'doc-co-cuu-kiem',
	'am-nhien-tieu-hon-chuong',
	'ngoc-nu-tam-kinh',
	'cu-yen-phan-phi',
	'vo-dang-truong-quyen',
	'that-thuong-quyen',
	'hoa-son-kiem-phap',
	'kim-cuong-bat-hoai',
	'nhat-duong-chi',
	'than-hanh-bach-bien',
	'nhat-kiem-tay-tay',
]

/**
 * A collection of all existing cards in this game.
 * @type {import("../game/cards.js").CARD[]}
 */
export const cards = []

/**
 * A map of card names to their upgrade function.
 */
export const cardUpgrades = {}

// Use Vite's glob import to import all cards. We don't use this because it'll make the project dependent on vite.
// const modules = import.meta.glob('./cards/*.js', {eager: true})
// for (const module of Object.values(modules)) {
// 	cards.push(module.default)
// 	cardUpgrades[module.default.name] = module.upgrade
// }

// Fill out the cards and upgrades maps.
for (const fileName of cardIndex) {
	const module = await import(`./cards/${fileName}.js`)
	cards.push(module.default)
	cardUpgrades[module.default.name] = module.upgrade
}
