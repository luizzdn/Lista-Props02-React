import { useState } from 'react'
import './App14.css'
import Imagem from './assets/post.webp'

function Post(props){
    return(
    <div>
        <h1>{props.titulo}</h1>
        <h3>de: {props.autor}</h3>
        <img src={props.post}/>
        <p>{props.conteudo}</p>
    </div>
    )
}

function App14() {

    return (
        <>
        <Post titulo="Viagem" autor="Luiz" post={Imagem} conteudo="Melhor viagem que já fiz!"/>
        </>
    )
}

export default App14