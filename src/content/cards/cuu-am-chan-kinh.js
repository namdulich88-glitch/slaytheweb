export default {
	name: 'Cuu Am Chan Kinh',
	type: 'power',
	energy: 2,
	target: 'player',
	powers: {regen: 2},
	description: 'Gain 2 Regen.',
	image: 'the-angel-of-death.jpg',
}

export const upgrade = (card) => ({
	...card,
	powers: {regen: 3},
	description: 'Gain 3 Regen.',
})
