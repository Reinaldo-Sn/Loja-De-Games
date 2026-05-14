import styled from "styled-components";

export const GameCardContainer = styled.div`
    position: relative;
    background-color: #122131;
    cursor: pointer;
    overflow: hidden;
    transition: transform 0.2s ease, box-shadow 0.2s ease;

    &:hover {
        transform: translateY(-4px);
        box-shadow: 0 8px 32px rgba(0, 219, 233, 0.15);
    }
`;

export const GameCardImage = styled.img`
    width: 100%;
    aspect-ratio: 3 / 4;
    object-fit: cover;
    display: block;
`;

export const GameCardInfo = styled.div`
    padding: 16px;

    .genre {
        font-size: 11px;
        letter-spacing: 1px;
        text-transform: uppercase;
        color: #00DBE9;
        opacity: 0.7;
    }

    h3 {
        color: #fff;
        font-size: 16px;
        margin: 6px 0 12px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }
`;
