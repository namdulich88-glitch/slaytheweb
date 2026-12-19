export default {
	name: 'Giang Long Thap Bat Chuong',
	type: 'attack',
	energy: 2,
	target: 'enemy',
	damage: 14,
	description: 'Deal 14 damage. The force of the Dragon-Subduing Palms shakes the enemy.',
	image: 'the-angel-of-death.jpg',
}

export const upgrade = (card) => ({
	...card,
	damage: 18,
	description: 'Deal 18 damage.',
})
