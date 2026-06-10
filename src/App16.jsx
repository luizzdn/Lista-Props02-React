import { useState } from 'react'
import './App.css'
import Imagem from './assets/robot.jpg'

function CardComImagem(props) {
    return (
        <div>
            <img src={props.img} alt="" />
            <h1>{props.titulo}</h1>
            <p>{props.texto}</p>
        </div>
    )
}

function App16() {

    return (
        <>
            <CardComImagem img={Imagem} titulo="INTELIGÊNCIA ARTIFICIAL" texto="Entenda a maneira certa de usar IA!" />
        </>
    )
}

export default App16