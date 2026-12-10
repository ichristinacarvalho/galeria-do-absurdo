import galeria from "../assets/galeria.jpeg";
import "./Hero.css";

function Hero() {
    return (
        <section className="hero-absurdo">
            <div className="hero-conteudo">
                <div className="hero-texto">
                    <h2>Por que resolver problemas reais quando você pode complicar os imaginários?</h2>
                    <p>Bem-vindo à curadoria definitiva de objetos questionáveis. De proteção aerodinâmica para cadarços a pedras com diploma de obediência, aqui cada item é projetado para desafiar a lógica e testar os limites do seu cartão de crédito.</p>
                    <a href="#catalogo" className="hero-botao">Explorar Catálogo</a>
                </div>
                <div className="hero-imagem">
                    <img src={galeria} alt="Imagem da Galeria do Absurdo" />
                </div>
            </div>
        </section>
    );
}

export default Hero;
