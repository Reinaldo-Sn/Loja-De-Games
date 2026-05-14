import { FooterBottom, FooterColumn, FooterContainer, FooterGrid } from "./style";
import logo from "../../../assets/logo.png";

export const Footer = () => (
    <FooterContainer>
        <FooterGrid>
            <FooterColumn>
                <img src={logo} alt="Neon Revolt" />
                <p>A sua loja de jogos para um futuro neon.</p>
            </FooterColumn>
            <FooterColumn>
                <h4>Loja</h4>
                <a href="#">Novidades</a>
                <a href="#">Promoções</a>
                <a href="#">Categorias</a>
                <a href="#">Pré-venda</a>
            </FooterColumn>
            <FooterColumn>
                <h4>Comunidade</h4>
                <a href="#">Fórum</a>
                <a href="#">Reviews</a>
                <a href="#">Eventos</a>
            </FooterColumn>
            <FooterColumn>
                <h4>Suporte</h4>
                <a href="#">Central de Ajuda</a>
                <a href="#">Contato</a>
                <a href="#">Privacidade</a>
                <a href="#">Termos</a>
            </FooterColumn>
        </FooterGrid>
        <FooterBottom>
            <span>© 2026 Neon Revolt. Todos os direitos reservados.</span>
        </FooterBottom>
    </FooterContainer>
);
