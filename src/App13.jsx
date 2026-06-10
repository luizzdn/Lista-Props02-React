import { useState } from 'react'
import './App13.css'
import Imagem from './assets/foto_usuario.webp'

function Perfil(props) {
    return (
        <div className='container'>
            <img src={props.foto} alt={props.texto} />
            <div className='text'>
            <p>Nome: {props.nome}</p>
            <p>E-mail: {props.email}</p>
            </div>
        </div>
    )
}

function App13() {

    return (
        <>
            <Perfil foto={Imagem} nome="Luiz" email="luzdanielmsousa@gmail.com" />
            <Perfil foto={Imagem} nome="Robson" email="robsondograu7@gmail.com" />
            <Perfil foto={Imagem} nome="Nilson" email="nilsinhoyoutuber01@gmail.com" />
        </>
    )
}

export default App13