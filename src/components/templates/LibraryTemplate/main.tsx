import Navbar from "../../organisms/NavBar/main";
import styled from "styled-components";

type LibraryTemplateProps = {
    gameList: React.ReactNode;
    detail: React.ReactNode;
    rightBar: React.ReactNode;
};

const TemplateContainer = styled.div`
    display: grid;
    grid-template-columns: 260px 1fr 300px;
    height: calc(100vh - 82px);
    background-color: #0B0E14;
    overflow: hidden;

    @media (max-width: 1400px) {
        grid-template-columns: 240px 1fr 280px;
    }

    @media (max-width: 1100px) {
        grid-template-columns: 220px 1fr;

        .right-col { display: none; }
    }

    @media (max-width: 700px) {
        grid-template-columns: 1fr;

        .left-col { display: none; }
    }
`;

export const LibraryTemplate = ({ gameList, detail, rightBar }: LibraryTemplateProps) => (
    <>
        <Navbar />
        <TemplateContainer>
            <div className="left-col">{gameList}</div>
            <div>{detail}</div>
            <div className="right-col">{rightBar}</div>
        </TemplateContainer>
    </>
);
