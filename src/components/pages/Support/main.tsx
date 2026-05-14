import {
    MdSearch,
    MdLockOutline,
    MdCreditCard,
    MdBuild,
    MdDownload,
    MdHeadsetMic,
    MdStar,
    MdChevronRight,
} from "react-icons/md";
import Navbar from "../../organisms/NavBar/main";
import { Footer } from "../../organisms/Footer/main";
import { Tags } from "../../atoms/Tag/main";
import {
    ArticleLink,
    CategoriesGrid,
    CategoryCard,
    CategoryIcon,
    ContactButton,
    ContactPanel,
    FeaturedPanel,
    HeroContent,
    HeroSearch,
    SupportBody,
    SupportHero,
    SupportMain,
    SupportPage,
    SupportSidebar,
} from "./style";

const HERO_BG = "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=1400&q=80";

const CATEGORIES = [
    {
        icon: <MdLockOutline />,
        color: "#00DBE9",
        title: "Conta & Segurança",
        description: "Recuperação de senha, 2FA, banimentos.",
    },
    {
        icon: <MdCreditCard />,
        color: "#7701D0",
        title: "Pagamentos & Reembolsos",
        description: "Histórico de compras, métodos de pagamento.",
    },
    {
        icon: <MdBuild />,
        color: "#E05252",
        title: "Problemas Técnicos",
        description: "Crashes, otimização, drivers.",
    },
    {
        icon: <MdDownload />,
        color: "#00DBE9",
        title: "Jogos & Downloads",
        description: "Instalação, atualizações lentas, DLCs.",
    },
];

const FEATURED_ARTICLES = [
    "Como ativar o AETHER Protect no seu login",
    "Resolvendo o Erro Code: X7-99 nas atualizações",
    "Política de Reembolso Automático",
];

const Support = () => (
    <SupportPage>
        <Navbar />

        <SupportHero $bg={HERO_BG}>
            <HeroContent>
                <Tags text="CENTRAL DE AJUDA" />
                <h1>Como podemos ajudar, Commander?</h1>
                <HeroSearch>
                    <MdSearch />
                    <input placeholder="Buscar jogos, guias de erro, pagamentos..." />
                </HeroSearch>
            </HeroContent>
        </SupportHero>

        <SupportBody>
            <SupportMain>
                <h2>Categorias Comuns</h2>
                <CategoriesGrid>
                    {CATEGORIES.map((cat) => (
                        <CategoryCard key={cat.title}>
                            <CategoryIcon $color={cat.color}>{cat.icon}</CategoryIcon>
                            <h3>{cat.title}</h3>
                            <p>{cat.description}</p>
                        </CategoryCard>
                    ))}
                </CategoriesGrid>
            </SupportMain>

            <SupportSidebar>
                <ContactPanel>
                    <div className="icon-wrap">
                        <MdHeadsetMic />
                    </div>
                    <h3>Ainda precisa de ajuda?</h3>
                    <p>
                        Nossa equipe de suporte está <span>online</span> e
                        pronta para ajudar na sua jornada.
                    </p>
                    <ContactButton>
                        <MdHeadsetMic />
                        Contact Support
                    </ContactButton>
                </ContactPanel>

                <FeaturedPanel>
                    <div className="panel-header">
                        <MdStar />
                        Artigos em Destaque
                    </div>
                    {FEATURED_ARTICLES.map((article) => (
                        <ArticleLink key={article} href="#">
                            {article}
                            <MdChevronRight />
                        </ArticleLink>
                    ))}
                </FeaturedPanel>
            </SupportSidebar>
        </SupportBody>

        <Footer />
    </SupportPage>
);

export default Support;
