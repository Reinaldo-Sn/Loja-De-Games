import styled from "styled-components";

export const CardContainer = styled.div`
    background-color: #122131;
    border: 1px solid #ffffff10;
    border-radius: 4px;
    overflow: hidden;
    transition: transform 0.2s, border-color 0.2s;

    &:hover {
        transform: translateY(-4px);
        border-color: #00DBE9;
    }
`;

export const CardImage = styled.img`
    width: 100%;
    aspect-ratio: 3 / 4;
    object-fit: cover;
`;

export const CardInfo = styled.div`
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 8px;

    h3 {
        font-size: 15px;
        color: #fff;
        margin: 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }

    .playtime {
        font-size: 12px;
        color: #ffffff60;
        margin: 0;
    }
`;

export const ActionButton = styled.button<{ $installed: boolean }>`
    width: 100%;
    padding: 10px;
    background-color: ${({ $installed }) => ($installed ? "#00DBE9" : "transparent")};
    border: 1px solid #00DBE9;
    color: ${({ $installed }) => ($installed ? "#000" : "#00DBE9")};
    font-family: inherit;
    font-weight: bold;
    cursor: pointer;
    transition: background-color 0.2s, color 0.2s;

    &:hover {
        background-color: ${({ $installed }) => ($installed ? "#7DF4FF" : "#00DBE920")};
    }
`;
