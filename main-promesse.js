const division = (a,b) =>{

   return new Promise((resolve, reject ) =>{
       if(b==0){
           reject("Problème de divission par zéero")
       }else{
           resolve (a/b)
       }
    })
}
console.log(division(10,2));
division(10, 2)
.then(resultat => console.log(resultat))
.catch(err => console.log(err))

division(10, 0)
.then(resultat => console.log(resultat))
// .catch(err => console.log(err))
.catch(err => console.log(`Erreur : ${err}`))
console.log('fin');
const somme = async (a, b) => a + b

// console.log(somme(20, 30));
// console.log(somme(20, 30));
somme(50, 140)
    .then(res => console.log(res))
    .catch(err => console.log(`Erreur : ${err}`))
console.log('--------------');

const sommeCarree = async (a, b) => {
    let s = await somme(a, b)
    // let s = 0
    // await somme(a, b).then(res => s = res)
    return s ** 2
}

// console.log(sommeCarree(2, 3));

sommeCarree(2, 4).then(res => console.log(res))