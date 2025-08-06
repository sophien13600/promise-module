/****************************************************
ES MODULE : module
********************************************************
*/ 
import x, { somme, produit } from  './fonction.js'

console.log(produit(2, 3));
console.log(somme(2, 3));
console.log(x(2, 3));
// import * as f from "./fonction.js"

// console.log(f.produit(2, 3));
// console.log(f.s(2, 3));
// console.log(f.s(2, 3));
// import {somme, produit} from "./fonction.js"
//  console.log(produit(2,3));
// console.log(somme(2,3));


// import {somme, produit} from "./fonction.js"
//  console.log(produit(2,3));
// console.log(somme(2,3));


/*******************************
 * COMMON JS
*************************************** 
*/
// const  {somme, produit} = require ("./fonction.js")

// console.log(produit(2,3));
// console.log(somme(2,3));


// const  focntions = require ("./fonction.js")

// console.log(focntions.produit(2,3));
// console.log(focntions.somme(2,3));