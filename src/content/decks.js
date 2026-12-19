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

/** Playable hero-themed decks; each archetype changes the opening card strategy. */
export const deck3 = {id:'quach-tinh',name:'Quách Tĩnh – Bắc Hiệp',cards:['Defend','Defend','Defend','Strike','Strike','Strike','Giang Long Thap Bat Chuong','Giang Long Thap Bat Chuong','Vo Dang Truong Quyen','Kim Cuong Bat Hoai','Nhat Duong Chi','Lang Ba Vi Bo']}
export const deck4 = {id:'hoang-dung',name:'Hoàng Dung – Cái Bang',cards:['Defend','Defend','Strike','Strike','Strike','Da Cau Bong Phap','Da Cau Bong Phap','Cu Yen Phan Phi','Than Hanh Bach Bien','Nhat Duong Chi','Vo Dang Truong Quyen']}
export const deck5 = {id:'duong-qua',name:'Dương Quá – Thần Điêu',cards:['Defend','Defend','Strike','Strike','Doc Co Cuu Kiem','Doc Co Cuu Kiem','Am Nhien Tieu Hon Chuong','Hoa Son Kiem Phap','Cu Yen Phan Phi','Lang Ba Vi Bo']}
export const deck6 = {id:'tieu-long-nu',name:'Tiểu Long Nữ – Cổ Mộ',cards:['Defend','Defend','Defend','Strike','Strike','Lang Ba Vi Bo','Lang Ba Vi Bo','Ngoc Nu Tam Kinh','Cu Yen Phan Phi','Hoa Son Kiem Phap']}
export const deck7 = {id:'truong-vo-ky',name:'Trương Vô Kỵ – Minh Giáo',cards:['Defend','Defend','Strike','Strike','Cuu Am Chan Kinh','Cuu Am Chan Kinh','Kim Cuong Bat Hoai','Nhat Duong Chi','That Thuong Quyen','Giang Long Thap Bat Chuong']}
export const deck8 = {id:'lenh-ho-xung',name:'Lệnh Hồ Xung – Độc Cô',cards:['Defend','Defend','Strike','Strike','Doc Co Cuu Kiem','Doc Co Cuu Kiem','Nhat Kiem Tay Tay','Hoa Son Kiem Phap','Than Hanh Bach Bien','Cu Yen Phan Phi']}
export const deck9 = {id:'lam-trieu-anh',name:'Lâm Triều Anh – Ngọc Nữ',cards:['Defend','Defend','Defend','Strike','Strike','Ngoc Nu Tam Kinh','Ngoc Nu Tam Kinh','Lang Ba Vi Bo','Cu Yen Phan Phi','Hoa Son Kiem Phap']}
export const deck10 = {id:'kieu-phong',name:'Kiều Phong – Tiêu Phong',cards:['Defend','Defend','Strike','Strike','Giang Long Thap Bat Chuong','Giang Long Thap Bat Chuong','That Thuong Quyen','Am Nhien Tieu Hon Chuong','Vo Dang Truong Quyen','Nhat Duong Chi']}
