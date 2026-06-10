import { useState } from 'react'
import './App.css'

function CardProduto(props) {
    return (
        <div>
            <h1>{props.nome}</h1>
            <p>{props.descricao}</p>
            <h2>{props.preco}</h2>
        </div>
    )
}


function App12() {

    return (
        <>
        <CardProduto nome="Notebook" descricao="Notebook Gamer para você se divertir jogando SEM LAG!" preco="R$ 4500,00"/>
        </>
    )
}

export default App12