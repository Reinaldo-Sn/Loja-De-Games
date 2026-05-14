import styled from "styled-components";

export const GameGridSection = styled.section`
    padding: 40px;
    background-color: #0B0E14;
`;

export const GameGridContainer = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 24px;
    margin-top: 32px;
`;
