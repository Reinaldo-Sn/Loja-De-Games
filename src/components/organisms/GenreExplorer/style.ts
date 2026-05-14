import styled from "styled-components";

export const GenreContainer = styled.section`
    padding: 0 40px;
    margin-top: 48px;

    .header-row {
        display: flex;
        align-items: center;
        gap: 12px;
        color: #fff;
        font-size: 14px;
        text-transform: uppercase;
        letter-spacing: 1px;
        margin-bottom: 24px;
        
        svg {
            color: #00DBE9;
            font-size: 20px;
        }
    }
`;

export const GenreGrid = styled.div`
    display: flex;
    gap: 16px;
    overflow-x: auto;
    padding-bottom: 16px;

    &::-webkit-scrollbar {
        height: 4px;
    }
    &::-webkit-scrollbar-thumb {
        background: #122131;
        border-radius: 2px;
    }
`;

export const GenreCard = styled.div`
    min-width: 120px;
    height: 120px;
    background-color: #122131;
    border: 1px solid #ffffff05;
    border-radius: 4px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 12px;
    cursor: pointer;
    transition: all 0.2s;

    svg {
        font-size: 32px;
        color: #ffffff40;
        transition: color 0.2s;
    }

    span {
        font-size: 11px;
        color: #ffffff40;
        text-transform: uppercase;
        letter-spacing: 1px;
    }

    &:hover {
        background-color: #1a2c3e;
        border-color: #00DBE930;
        transform: translateY(-4px);

        svg, span {
            color: #00DBE9;
        }
    }
`;
