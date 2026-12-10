import "./Header.css";

function Header() {
    return (
        <header className="header-absurdo">
            <div className="header-conteudo">
                <div className="header-marca">
                    <h1>Galeria do Absurdo</h1>
                    <p>Soluções brilhantes para problemas que ninguém nunca teve.</p>
                </div>

                <nav className="header-nav">
                    <a href="#catalogo">Catálogo</a>
                    <a href="#cadastro" className="link-destaque">Cadastrar Invenção</a>
                </nav>
            </div>
        </header>
    );
}

export default Header;
