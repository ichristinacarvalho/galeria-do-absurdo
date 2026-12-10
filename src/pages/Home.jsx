// Importações
import { useState, useEffect } from "react";
import ProdutoCard from "../components/ProdutoCard";
import gc from "../assets/guardachuva.jpeg";
import pedra from "../assets/pedrapet.jpeg";
import garfo from "../assets/garfo.jpeg";
import ar from "../assets/ar.jpeg";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Footer from "../components/Footer";
import "./Home.css";

// Lista inicial de produtos fora do componente
const produtosIniciais = [
    {
        id: 1,
        nome: "Guarda-Chuva para Sapatos",
        preco: 49.50,
        descricao: "Proteção aerodinâmica individual para manter seus cadarços secos em garoas leves.",
        imagem: gc
    },
    {
        id: 2,
        nome: "Pedra de Estimação (Adestrada)",
        preco: 89.50,
        descricao: "Não late, não precisa passear e já vem treinada no comando: fica.",
        imagem: pedra
    },
    {
        id: 3,
        nome: "Garfo Giratório Manual",
        preco: 60.50,
        descricao: "Você gira com a própria mão para enrolar o macarrão, exatamente como um garfo comum, mas custando o triplo.",
        imagem: garfo
    },
    {
        id: 4,
        nome: "Ar Engarrafado de Segunda-Feira",
        preco: 110.50,
        descricao: "Colhido às 7h da manhã para quem sente falta daquela leve melancolia no meio do fim de semana.",
        imagem: ar
    }
];

// Função Home
function Home() {
    const [produtos, setProdutos] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [nome, setNome] = useState("");
    const [preco, setPreco] = useState("");
    const [descricao, setDescricao] = useState("");
    const [imagem, setImagem] = useState("");
    const [busca, setBusca] = useState("");

    useEffect(() => {
        setTimeout(() => {
            setProdutos(produtosIniciais);
            setCarregando(false);
        }, 2000);
    }, []);

    function handleSubmit(e) {
        e.preventDefault();

        let novoProduto = {
            id: Date.now(),
            nome: nome,
            preco: Number(preco),
            descricao: descricao,
            imagem: imagem
        };

        setProdutos([...produtos, novoProduto]);

        setNome("");
        setPreco("");
        setDescricao("");
        setImagem("");
    }

    const produtosFiltrados = produtos.filter((produto) =>
        produto.nome.toLowerCase().includes(busca.toLowerCase())
    );

    return (
        <>
            <Header />
            <Hero />
            <main className="home-main">

                <section id="catalogo" className="secao-catalogo">
                    <div className="catalogo-topo">
                        <h2>Catálogo de Invenções</h2>

                        <input
                            type="text"
                            className="input-busca"
                            placeholder="O que você definitivamente não precisa hoje?"
                            value={busca}
                            onChange={(e) => setBusca(e.target.value)}
                        />
                        <p className="contador-produtos">Exibindo {produtosFiltrados.length} invenções</p>
                    </div>

                    {carregando ? (
                        <p className="mensagem-status">Carregando acervo absurdo...</p>
                    ) : produtosFiltrados.length === 0 ? (
                        <p className="mensagem-status">
                            Parabéns! Nem a gente conseguiu inventar algo tão absurdo quanto "{busca}" ainda.
                        </p>
                    ) : (
                        <div className="grid-produtos">
                            {produtosFiltrados.map((produto) => (
                                <ProdutoCard
                                    key={produto.id}
                                    nome={produto.nome}
                                    preco={produto.preco}
                                    descricao={produto.descricao}
                                    imagem={produto.imagem}
                                />
                            ))}
                        </div>
                    )}
                </section>

                <section id="cadastro" className="secao-cadastro">
                    <h2>Inventar Nova Inutilidade</h2>
                    <p className="subtitulo-cadastro">
                        Teve uma ideia brilhantemente desnecessária? Adicione ao nosso acervo.
                    </p>

                    <form onSubmit={handleSubmit} className="form-cadastro">
                        <input
                            type="text"
                            placeholder="Digite o nome do produto"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                            required
                        />

                        <input
                            type="number"
                            placeholder="Digite o preço do produto (R$)"
                            value={preco}
                            onChange={(e) => setPreco(e.target.value)}
                            step={0.01}
                            min="0"
                            required
                        />

                        <input
                            type="text"
                            placeholder="Digite aqui a descrição do produto"
                            value={descricao}
                            onChange={(e) => setDescricao(e.target.value)}
                            required
                        />

                        <input
                            type="text"
                            placeholder="Link da imagem (opcional)"
                            value={imagem}
                            onChange={(e) => setImagem(e.target.value)}
                        />

                        <button type="submit">Adicionar Produto</button>
                    </form>
                </section>

            </main>
            <Footer />
        </>
    );
}

export default Home;
