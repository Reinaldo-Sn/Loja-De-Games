import Navbar from "../../organisms/NavBar/main";
import { Footer } from "../../organisms/Footer/main";
import { 
    DetailTemplateContainer, 
    HeroSection, 
    LeftColumn, 
    MainGrid, 
    RightColumn 
} from "./style";

type GameDetailTemplateProps = {
    hero: React.ReactNode;
    media: React.ReactNode;
    about: React.ReactNode;
    specs: React.ReactNode;
    purchase: React.ReactNode;
    similar: React.ReactNode;
};

export const GameDetailTemplate = ({ 
    hero, 
    media, 
    about, 
    specs, 
    purchase, 
    similar 
}: GameDetailTemplateProps) => (
    <DetailTemplateContainer>
        <Navbar />
        {hero}
        <MainGrid>
            <LeftColumn>
                {media}
                {about}
                {specs}
            </LeftColumn>
            <RightColumn>
                {purchase}
                {similar}
            </RightColumn>
        </MainGrid>
        <Footer />
    </DetailTemplateContainer>
);
