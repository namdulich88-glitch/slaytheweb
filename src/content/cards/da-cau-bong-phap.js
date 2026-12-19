export default {
	name: 'Da Cau Bong Phap',
	type: 'attack',
	energy: 1,
	target: 'enemy',
	damage: 7,
	powers: {weak: 1},
	description: 'Deal 7 damage and weaken the enemy.',
	image: 'wuxia-chuong-phap.svg',
}

export const upgrade = (card) => ({
	...card,
	damage: 10,
	description: 'Deal 10 damage and weaken the enemy.',
})
