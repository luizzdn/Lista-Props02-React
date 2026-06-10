import { useState } from 'react'
import './App11.css'
import Imagem from './assets/foto_usuario.webp'

function Perfil(props){
  return(
    <div>
      <img src={props.foto} alt="Foto do Usuario" />
      <p>Nome: {props.nome}</p>
      <p>E-mail: {props.email}</p>
    </div>
  )
}

function App11() {

  return (
    <>
    <Perfil foto={Imagem} nome="Luiz Daniel" email="luizdanielmsousa@gmail.com"/>
    </>
  )
}

export default App11
