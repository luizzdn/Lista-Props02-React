import './App.css'

function Comentario(props) {
    return (
        <div>
            <h4>{props.autor}</h4>
            <p>{props.mensagem}</p>
        </div>
    )
}

function ListaComentarios() {
    return(
        <div>
            <Comentario autor="Daniel" mensagem="Um ótimo lugar mesmo!" />
            <Comentario autor="Neymar Jr" mensagem="Me leva junto da próxima vez" />
            <Comentario autor="Michael Jackson" mensagem="Pena que não fui aí antes de partir" />
        </div>
    )
} 

function App15() {

    return (
        <>
            <ListaComentarios />
        </>
    )
}

export default App15