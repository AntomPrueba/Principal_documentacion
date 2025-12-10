//OPERADORES ARITMETICOS + - * / % () */

let a = 4 + 8
console.log(a)


let b = 100 - 8
console.log(b)


let c = 4 * 8
console.log(c)


let d = 10 / 8
console.log(d)

//TRABAJANDO CON EL MODULO %
let residuo = 5 % 2
console.log (residuo)


//OPERADORES RELACIONALES > < >= <= == === != !== */
console.log (8>10)
console.log (8<10)
console.log (10>=10)
console.log (8<=10)
console.log (8>10)


// = 1 igual es asignacion de variables
// == 2 iguales es comparacion de variables 
// === 3 iiguales es compracion de tipo de valor y tipo de dato

console.log(7 == 7)
console.log( "7" == 7)
console.log(0 == false)


console.log(7 === 7)
console.log( "7" === 7)
console.log(0 === false)



//INCREMENTO DECREMENTO////////////////////////////
let i = 4
console.log(++i)

let J = 4
console.log(--J)


//OPERADORES LOGICOS
/*
   ! - NOT: Niega, es decir lo que es verdadero lo vuelve y viceversa
   || - OR: Cuando tengo 2 o mas condiciones, con que una se cumpla el OR validara 
   && - AND: Cuando tengo dos o mas condiciones, todas tienen que cumplirse validara
*/

console.log(!true) //NOT
console.log(!false) //MOT
console.log((9 === 9)|| ("9" === 9)) //OR
console.log((9 === 9)&& ("9" === 9)) //AND
console.log((9 === 9)&& ("9" === "9")) //AND

