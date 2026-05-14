import Navbar from "../../organisms/NavBar/main";
import { Footer } from "../../organisms/Footer/main";

type StoreTemplateProps = {
    hero: React.ReactNode;
    sections: React.ReactNode;
};

export const StoreTemplate = ({ hero, sections }: StoreTemplateProps) => (
    <>
        <Navbar />
        {hero}
        {sections}
        <Footer />
    </>
);
