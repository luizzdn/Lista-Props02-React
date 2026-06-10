import { useState } from 'react'
import './App.css'

function Menu(){
    const lista = ["Home", "Sobre", "Contato"];
    return (
        <ul>
            <li>
                <a href="">{lista[0]}</a>
            </li>
              <li>
                <a href="">{lista[1]}</a>
            </li>
              <li>
                <a href="">{lista[2]}</a>
            </li>
        </ul>
    )
}

function App19() {

    return (
        <>
        <Menu />
        </>
    )
}

export default App19