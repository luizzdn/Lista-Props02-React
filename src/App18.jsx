import { useState } from 'react'
import './App.css'


function Aluno(props){
    const aprovado = props.nota >= 6;

    return (
        <div>
            <p>Nome: {props.nome}</p>
            <p>Nota: {props.nota}</p>
            <p>Status: {aprovado ? "Aprovado!" : "Reprovado!"}</p>
        </div>
    )
}

function App18() {

    return (
        <>
        <Aluno nome="Luiz" nota={7}/>
        </>
    )
}

export default App18