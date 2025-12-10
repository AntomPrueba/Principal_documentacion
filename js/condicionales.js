/*CONDICIONALES IF - ELSE*/

let edad = 15

if(edad >= 18){
    console.log(" Eres mayor de edad ")
}else{
    console.log(" Eres menor de edad ")
}

/* IF - ELSE IF - ELSE**/

// Dejame dormir 0hrs - 5hrs
// buenos dias 6hrs - 11hrs 
// buenas tardes 12hrs - 18hrs
// buenas noches 19hrs - 23hrs

let horaLocal = 24

if((horaLocal >=0) && (horaLocal <=5)){
    console.log(" Dejame dormir ")
}else if((horaLocal >=6) && (horaLocal <=11)){
    console.log(" Buenos dias ")
}else if((horaLocal >=12) && (horaLocal <=18)){
    console.log(" Buenas Tardes ")
}else{
    console.log(" Buenos Noches ")
}




/* OPERADOR TERNIARIO ES BUENO CONOCER LA ESTRUCTURA */
console.log(" Operador terniario ")
let eresMayor = (edad >= 18)
?"Eres mayor de edad"
:"Eres menor de edad"
console.log(eresMayor)



/* SWITCH CASE */
let dia = 2

switch(dia){
    case 0:
    console.log("Lunes");
    break;

    case 1:
    console.log("Martes");
    break;

    case 2:
    console.log("Miercoles");
    break;

    case 3:
    console.log("Jueves");
    break; 

    case 4:
    console.log("Viernes");
    break;

    default:
        console.log("Viernes");
        break;

}


