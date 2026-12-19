export default {name:'That Thuong Quyen',type:'attack',energy:2,target:'enemy',damage:13,powers:{vulnerable:1},description:'Deal 13 damage and make the enemy Vulnerable.',image:'wuxia-chuong-phap.svg'}
export const upgrade = (card) => ({...card,damage:17,description:'Deal 17 damage and make the enemy Vulnerable.'})
