export default {
	name: 'Lang Ba Vi Bo',
	type: 'skill',
	energy: 1,
	target: 'player',
	block: 9,
	description: 'Gain 9 Block as you evade the incoming attack.',
	image: 'wuxia-khinh-cong.svg',
}

export const upgrade = (card) => ({
	...card,
	block: 12,
	description: 'Gain 12 Block.',
})
