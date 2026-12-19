export default {name:'Vo Dang Truong Quyen',type:'attack',energy:1,target:'enemy',damage:6,block:4,description:'Deal 6 damage and gain 4 Block.',image:'wuxia-chuong-phap.svg'}
export const upgrade = (card) => ({...card,damage:9,block:6,description:'Deal 9 damage and gain 6 Block.'})
