import { useState } from "react"

let frutas = ["Mango", "Manzana"]

function EjemState() {
    const [nameUser, setNameUser] = useState("Diego")
    const [ageUser, setAgeUser] = useState(27)
    const [stateUser, setStateUser] = useState(true)
    const [array, setArray] = useState(frutas)
    const [objeto, setObjeto] = useState({
        nombre:"Andres",
        edad:23
    })
    
    function cambiarDatos(){
        setNameUser(nameUser + " Huarsaya")
        setAgeUser(ageUser + 10)
        setStateUser(!stateUser)
        setArray([...array,"Fresa", "Papaya"])
        setObjeto({
            ...objeto,
            cargo:"Mantenimiento",
            sueldo:4000
        })
    }
    
    return (
        <div>
            <p>{nameUser}</p>
            <p>{ageUser}</p>
            <p>{console.log(stateUser)}</p>
            <p>{array}</p>
            <p>{objeto.nombre}</p>
            <p>{objeto.edad}</p>
            <button onClick={cambiarDatos}>Cambiar datos</button>
            {console.log(objeto)}
        </div>
    )
}

export default EjemState