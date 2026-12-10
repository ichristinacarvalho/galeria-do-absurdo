// Importações
import { useState } from "react";
import "./ProdutoCard.css";

// Imagem padrão com dimensões
const imagemPadrao = "https://placehold.co";

function ProdutoCard({ nome, preco, imagem, descricao }) {
    // Estado para controlar se o botão foi clicado
    const [comprado, setComprado] = useState(false);

    // Função que muda o estado ao clicar e volta ao normal depois de 2,5 segundos
    function handleComprar() {
        setComprado(true);

        setTimeout(() => {
            setComprado(false);
        }, 2500);
    }

    return (
        <div className="produto-card">

            <span className="etiqueta-absurdo">Inutilidade Garantida</span>

            <img src={imagem || imagemPadrao} alt={nome} />

            <h3>{nome}</h3>
            <p>{descricao}</p>
            <span className="produto-preco">R$ {Number(preco).toFixed(2)}</span>

            <button onClick={handleComprar} disabled={comprado}>
                {comprado ? "Adicionado ao carrinho imaginário! ✓" : "Comprar"}
            </button>
        </div>
    );
}

export default ProdutoCard;
