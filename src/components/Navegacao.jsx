import { useState } from "react";
import "../style/Navegacao.css"

function Navegacao() {
    const [menuAberto, setMenuAberto] = useState(false);

    return (
        <div className="navegacao-container">

            <div className="content-navegacao">
                <a className="logo" href="/" aria-label="TechNova - início">
                    <img src="../../public/Logo Tecnovafuturista em Azul e Ciano.png" alt="Logo" />
                </a>

                <button
                    className="menu-toggle"
                    type="button"
                    aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
                    aria-expanded={menuAberto}
                    aria-controls="site-navigation"
                    onClick={() => setMenuAberto(!menuAberto)}
                >
                    <span />
                    <span />
                    <span />
                </button>

                <div className={`navegacao-menu ${menuAberto ? "navegacao-menu-aberta" : ""}`}>
                    <nav id="site-navigation" className="navegacao">
                        <ul>
                            <li><a href="/" onClick={() => setMenuAberto(false)}>Home</a></li>
                            <li><a href="#sobre" onClick={() => setMenuAberto(false)}>Sobre</a></li>
                            <li><a href="#servicos" onClick={() => setMenuAberto(false)}>Serviços</a></li>
                            <li><a href="#depoimentos" onClick={() => setMenuAberto(false)}>Depoimentos</a></li>
                            <li><a href="#contato" onClick={() => setMenuAberto(false)}>Contato</a></li>
                        </ul>
                    </nav>

                    <div className="botao-fale-conosco">
                        <a href="#contato" className="botao" onClick={() => setMenuAberto(false)}>Fale Conosco</a>
                    </div>
                </div>
            </div>
            
        </div>
    )
}


export default Navegacao

