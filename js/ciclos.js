/* CICLOS */
let contador  = 0



while(contador > 10){
    console.log(contador)
    contador++ 
}


/* DO WHILE*/ 
do{
    console.log("do while" + contador)
}while(contador < 10){
    console.log("mostrar while")
}

/* FOR */
for (let i = 0 ; i < 10; i++){
    console.log(i)
}


/*IMPORTANTE VARIANTES DEL CICLO FOR*/
//FOR IN FUNCIONA PARA RECORRER OBJETOS
const persona = {
    nombre:"Jhon",
    apellido:"Ponce",
    edad: 36
}

for (const propiedad in persona) {
    console.log(` Key: ${propiedad},
                  value ${persona[propiedad]}`)
}

//FOR OF FUNCIONA PARA RECORRER NUMEROS O CARACTERES
const numeros = ["10","20","30","40","50"]
console.log(numeros)


for (const caracter of numeros) {
    console.log(numeros)
}