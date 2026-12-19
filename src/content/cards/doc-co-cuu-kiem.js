export default {
	name: 'Doc Co Cuu Kiem',
	type: 'attack',
	energy: 2,
	target: 'enemy',
	damage: 16,
	description: 'Deal 16 damage with a precise sword strike.',
	image: 'wuxia-chang-kiem.svg',
}

export const upgrade = (card) => ({
	...card,
	damage: 21,
	description: 'Deal 21 damage.',
})
