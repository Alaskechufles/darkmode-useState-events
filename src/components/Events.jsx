import { useState } from "react";

function Events() {
  const [titulo, setTitulo] = useState("Eventos");
  const [color, setColor] = useState("bg-red-500");
  const [activo, setActivo] = useState(false);

/*   const [nombre,setNombre] = useState("") */
    const [persona, setPersona] = useState({
        ciudad:"Arequipa",
        casado:true,
        hijos:3,
        nombre:"Daniel"
    })

  function cambiarTitulo(e) {
    setTitulo(e.target.value);
  }

  function cambiarColor() {
    setActivo(!activo);
  }

  function enviarForm(e){
    e.preventDefault()
    alert("Bienvenido " + persona.nombre + " de edad " + persona.edad)
  }

  return (
    <div>
        <form onSubmit={enviarForm}>
            <input onChange={(e)=>setPersona({...persona, nombre:e.target.value})} type="text" placeholder="name"/>
            <input onChange={(e)=>setPersona({...persona, edad:e.target.value})} type="number" placeholder="age"/>
            <button type="submit">enviar</button>
        </form>
        {console.log(persona)}


      {/* <h2 className={activo ? "bg-red-500" : "bg-green-400"}>{titulo}</h2>
      <input onChange={cambiarTitulo} className="border" type="text" />
      <input
        className=""
        onChange={cambiarColor}
        type="checkbox"
        name=""
        id=""
      /> */}
    
      {/* {activo ? <div>Este es un elemento que se muestroo u oculta</div> : ""} */}
    </div>
  );
}

export default Events;
