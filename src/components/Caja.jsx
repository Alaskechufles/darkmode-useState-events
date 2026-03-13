function Caja({saludoProp}) {

    let user2 = "Andres"
    return (
        <div>
            {console.log(()=>saludoProp(user2))}
            Hola esta es mi caja
            <button onClick={()=>saludoProp(user2)}>Saludo 2</button>
        </div>
    )
}

export default Caja