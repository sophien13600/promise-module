//ES MODULE
function somme(a,b){
    return a+b
}
function produit(a,b){
    return a*b
}
// export default function soustraction(a,b){
//     return a-b
// }
const division = (a, b) => a / b
export default division
const PI = 3.1415
const AGE_RETRAIIE = 64
// export default {PI, AGE_RETRAIIE}
export { somme, produit }
// export { somme as s, produit }
//export {somme,produit}
// export function produit(a,b){
//     return a*b
// }
// export function somme(a,b){
//     return a+b
// }
//COMMON JS
//module.exports = {somme, produit}