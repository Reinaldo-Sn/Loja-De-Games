import Navbar from "../../organisms/NavBar/main";
import { Footer } from "../../organisms/Footer/main";

type CategoriesTemplateProps = {
    header: React.ReactNode;
    sidebar: React.ReactNode;
    main: React.ReactNode;
};

export const CategoriesTemplate = ({ header, sidebar, main }: CategoriesTemplateProps) => (
    <>
        <Navbar />
        <div style={{ minHeight: "calc(100vh - 82px)", padding: "40px" }}>
            {header}
            <div style={{ display: "flex", gap: "40px" }}>
                {sidebar}
                <div style={{ flex: 1 }}>{main}</div>
            </div>
        </div>
        <Footer />
    </>
);
