import Navbar from "../../organisms/NavBar/main";
import { Footer } from "../../organisms/Footer/main";
import { 
    SupportColumn, 
    SupportContainer, 
    SupportContent, 
    SupportHero 
} from "./style";

type SupportTemplateProps = {
    heroTitle: string;
    heroBadge: string;
    heroSearchPlaceholder: string;
    mainContent: React.ReactNode;
    sidebar: React.ReactNode;
};

export const SupportTemplate = ({ 
    heroTitle, 
    heroBadge, 
    heroSearchPlaceholder, 
    mainContent, 
    sidebar 
}: SupportTemplateProps) => (
    <SupportContainer>
        <Navbar />
        <SupportHero>
            <span className="badge">{heroBadge}</span>
            <h1>{heroTitle}</h1>
            <div className="search-wrapper">
                <input type="text" placeholder={heroSearchPlaceholder} />
            </div>
        </SupportHero>
        <SupportContent>
            <SupportColumn>
                {mainContent}
            </SupportColumn>
            <SupportColumn>
                {sidebar}
            </SupportColumn>
        </SupportContent>
        <Footer />
    </SupportContainer>
);
