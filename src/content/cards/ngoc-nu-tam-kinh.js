export default {name:'Ngoc Nu Tam Kinh',type:'skill',energy:1,target:'player',block:8,powers:{regen:1},description:'Gain 8 Block and 1 Regen.',image:'wuxia-noi-cong.svg'}
export const upgrade = (card) => ({...card,block:11,powers:{regen:2},description:'Gain 11 Block and 2 Regen.'})
