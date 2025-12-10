let main__content = document.querySelector("#main__content")
let template_pokemones = document.querySelector("#template_pokemones").content
let fragment__pokemon = document.createDocumentFragment()


document.addEventListener("DOMContentLoaded", () =>{
    dataFechPrincipal()
})


const dataFechPrincipal = async () =>{
    try{
        const resulAPI_1 = await fetch("https://pokeapi.co/api/v2/")
        const dataAPI1 = await resulAPI_1.json()
        //console.log(dataAPI1)
        pintandoPokemones41_60(dataAPI1)

        //DELEGACION DE EVENTOS
        document.addEventListener("click", (e) =>{
            if(e.target.id === "uno_k"){
                console.log(" Presionaste uno ")
                main__content.textContent = pintandoPokemones01_20(dataAPI1)
                pintandoPokemones01_20(dataAPI1)
            }else if(e.target.id === "dos_k"){
                console.log(" Presionaste dos ")
                main__content.textContent = pintandoPokemones21_40(dataAPI1)
                pintandoPokemones21_40(dataAPI1)
            }else if(e.target.id === "tres_k"){
                console.log(" Presionaste tres ")
                main__content.textContent = pintandoPokemones41_60(dataAPI1)
                pintandoPokemones41_60(dataAPI1)
            }
        })
        

    }catch(error){
        console.log("Error al cargar dataFechPrincipal ")
    }
}


//01 AL 20
const pintandoPokemones01_20 = (dataAPI1) =>{
    //console.log(dataAPI1.pokemon)
    let url2 = dataAPI1.pokemon
    const dataFechPrincipal2 = async () =>{
        try{
            const resulAPI_2 = await fetch(url2)
            const dataAPI_2 = await resulAPI_2.json()
            //console.log(dataAPI_2.count)
            //console.log(dataAPI_2.next)
            //console.log(dataAPI_2.previous)
            //console.log(dataAPI_2.results)

            let next = dataAPI_2.next
            let previous = dataAPI_2.previous


             //LINEA PARA PINTAR LOS PRIMEROS 20 PK
             //console.log(dataAPI_2.results)
             dataAPI_2.results.forEach(element => {
                //console.log(element.url)
                let url3 = element.url

                const pintar = async () =>{
                    try{
                        let resR = await fetch(url3)
                        let dataR = await resR.json()
                        //console.log(dataR)
                        template_pokemones.querySelector("#namePoke").textContent = dataR.name
                        template_pokemones.querySelector("img").setAttribute("src",dataR.sprites.other.dream_world.front_default)
                        template_pokemones.querySelector("img").setAttribute("alt",dataR.name)


                        let clonando = template_pokemones.cloneNode(true)
                        fragment__pokemon.appendChild(clonando)
                        main__content.appendChild(fragment__pokemon)


                    }catch(error){
                        console.log(" Fallo en pintar ")
                    }
                } 
                pintar()

             });


            }catch(error){
                console.log(" Error en dataFechPrincipal2 ")
            }
    }
    dataFechPrincipal2()
}



//21 AL 40
const pintandoPokemones21_40 = (dataAPI1) =>{
     //console.log(dataAPI1.pokemon)
     let url2 = dataAPI1.pokemon
     const dataFechPrincipal2 = async () =>{
         try{
             const resulAPI_2 = await fetch(url2)
             const dataAPI_2 = await resulAPI_2.json()
             //console.log(dataAPI_2.count)
             //console.log(dataAPI_2.next)
             //console.log(dataAPI_2.previous)
             //console.log(dataAPI_2.results)
 
             let next = dataAPI_2.next      //
             let previous = dataAPI_2.previous

             const urlNext = async () =>{
                try{
                    let resUrlNext = await fetch(next)
                    let dataUrlNext = await resUrlNext.json()
                    //console.log(dataUrlNext.count)
                    //console.log(dataUrlNext.next)
                    //console.log(dataUrlNext.previous)

                    //ACCEDIENDO A POKEMONES DEL 21-40
                    //console.log(dataUrlNext.results)
                    dataUrlNext.results.forEach(element =>{
                        //console.log(element.url)
                        const urlNext_2 = async () =>{
                            try{
                              let resUrlNext_2 = await fetch(element.url) 
                              let dataUrlNext_2 = await resUrlNext_2.json()
                              //console.log(dataUrlNext_2)
                                template_pokemones.querySelector("#namePoke").textContent = dataUrlNext_2.name
                                template_pokemones.querySelector("img").setAttribute("src",dataUrlNext_2.sprites.other.dream_world.front_default)
                                template_pokemones.querySelector("img").setAttribute("alt",dataUrlNext_2.name)


                                let clonando = template_pokemones.cloneNode(true)
                                fragment__pokemon.appendChild(clonando)
                                main__content.appendChild(fragment__pokemon)


                            }catch(error){
                                console.log(" Error de carga en urlNext_2")
                            }
                        }
                        urlNext_2()
                    })

                }catch(error){
                    console.log(" Error en carga urlNext ")
                }
             }
             urlNext()

 
             }catch(error){
                 console.log(" Error en dataFechPrincipal2 ")
             }
     }
     dataFechPrincipal2()
}



//41 AL 60
const pintandoPokemones41_60 = (dataAPI1) =>{
    //console.log(dataAPI1.pokemon)
    let url2 = dataAPI1.pokemon
    const dataFechPrincipal2 = async () =>{
        try{
            const resulAPI_2 = await fetch(url2)
            const dataAPI_2 = await resulAPI_2.json()
            //console.log(dataAPI_2.count)
            //console.log(dataAPI_2.next)
            //console.log(dataAPI_2.previous)
            //console.log(dataAPI_2.results)

            let next = dataAPI_2.next      //
            let previous = dataAPI_2.previous

            const urlNext = async () =>{
               try{
                   let resUrlNext = await fetch(next)
                   let dataUrlNext = await resUrlNext.json()
                   //console.log(dataUrlNext.next)
                   //console.log(dataUrlNext.count)
                   //console.log(dataUrlNext.next)
                   //console.log(dataUrlNext.previous)

                   //ACCEDIENDO A POKEMONES DEL 41-60
                   //console.log(dataUrlNext.next)
                   const urlNext_2 = async () =>{
                    try{
                        let resUrlNext_2 = await fetch(dataUrlNext.next) 
                        let dataUrlNext_2 = await resUrlNext_2.json()
                        //console.log(dataUrlNext_2.results)
                        dataUrlNext_2.results.forEach(element =>{
                            //console.log(element.url)

                            const urlNext_3 = async () =>{
                                try{
                                    let resUrlNext_3 = await fetch(element.url) 
                                    let dataUrlNext_3 = await resUrlNext_3.json()
                                    //console.log(dataUrlNext_3.name)
                                    template_pokemones.querySelector("#namePoke").textContent = dataUrlNext_3.name
                                    template_pokemones.querySelector("img").setAttribute("src",dataUrlNext_3.sprites.other.dream_world.front_default)
                                    template_pokemones.querySelector("img").setAttribute("alt",dataUrlNext_3.name)

                                    let clonando = template_pokemones.cloneNode(true)
                                    fragment__pokemon.appendChild(clonando)
                                    main__content.appendChild(fragment__pokemon)

                                }catch(error){
                                    console.log(" Error de carga de  urlNext_3 41 al 60")
                                }
                            }
                            urlNext_3()
                        })
    

                    }catch(error){
                        console.log(" Error de carga de  urlNext_2 41 al 60")
                    }
                   }
                   urlNext_2()

               }catch(error){
                   console.log(" Error en carga urlNext ")
               }
            }
            urlNext()


            }catch(error){
                console.log(" Error en dataFechPrincipal2 ")
            }
    }
    dataFechPrincipal2()
}

