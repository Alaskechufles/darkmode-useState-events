import { useState } from "react";
import Caja from "./components/Caja";
import EjemState from "./components/EjemState";
import Events from "./components/Events";

function App() {
  function toggleDarkmode() {
    /*   primera forma */
    /*     document.documentElement.classList.toggle("dark")
     */
    /*  segunda forma */
    /*   
     let bodyHTML = document.querySelector("#bodyhtml")
    console.log(bodyHTML)
    bodyHTML.classList.toggle("dark") 
    */
  }

  return (
    <>
      {/*  <Events/> */}
      <button onClick={toggleDarkmode}>Darkmode</button>
    </>
  );
}

export default App;
