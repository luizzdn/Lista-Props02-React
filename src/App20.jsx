import './App20.css'
import Imagem from './assets/robot.jpg'

function Layout(props) {

    return (
        <>
            <header>
                <div class="logo">{props.logo}</div>

                <nav>
                    <a href="">{props.link1}</a>
                    <a href="">{props.link2}</a>
                    <a href="">{props.link3}</a>
                </nav>
            </header>

            <section>
                <img src={props.img} />
            </section>
        </>
    )
}

function App20() {

    return (
        <>
        <Layout logo="Site" link1="Home" link2="Sobre" link3="Contato" />
        </>
    )
}

export default App20