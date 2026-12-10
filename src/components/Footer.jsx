import "./Footer.css";

function Footer() {
    return (
        <footer className="footer-absurdo">
            <div className="footer-conteudo">
                <p className="footer-aviso">
                    <strong>Aviso Legal:</strong> Nenhum produto exibido nesta galeria possui garantia, devolução, certificação do Inmetro ou qualquer utilidade comprovada pela ciência.
                </p>

                <hr />

                <div className="footer-creditos">
                    <p>© 2026 Galeria do Absurdo. Todos os direitos reservados (embora ninguém queira copiar).</p>
                    <p>Idealizado e desenvolvido por Isabella Carvalho.</p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;