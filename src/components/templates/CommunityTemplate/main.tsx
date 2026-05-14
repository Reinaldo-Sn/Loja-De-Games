import Navbar from "../../organisms/NavBar/main";
import styled from "styled-components";

type CommunityTemplateProps = {
    sidebarLeft: React.ReactNode;
    feed: React.ReactNode;
    sidebarRight: React.ReactNode;
};

const TemplateContainer = styled.div`
    display: grid;
    grid-template-columns: 280px 1fr 320px;
    gap: 24px;
    max-width: 1600px;
    margin: 0 auto;
    padding: 24px;
    min-height: calc(100vh - 82px);
    background-color: #0B0E14;

    @media (max-width: 1200px) {
        grid-template-columns: 250px 1fr;
        .right-sidebar { display: none; }
    }

    @media (max-width: 900px) {
        grid-template-columns: 1fr;
        .left-sidebar { display: none; }
    }
`;

export const CommunityTemplate = ({ sidebarLeft, feed, sidebarRight }: CommunityTemplateProps) => (
    <>
        <Navbar />
        <TemplateContainer>
            <aside className="left-sidebar">{sidebarLeft}</aside>
            <main>{feed}</main>
            <aside className="right-sidebar">{sidebarRight}</aside>
        </TemplateContainer>
    </>
);
