import styled from "styled-components";

export const CardContainer = styled.div<{ $image: string }>`
    position: relative;
    border-radius: 4px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 16px;
    min-height: 240px;
    cursor: pointer;
    text-decoration: none;
    color: inherit;
    background-image: url(${({ $image }) => $image});
    background-size: cover;
    background-position: center;
    transition: transform 0.2s, box-shadow 0.2s;

    &::before {
        content: '';
        position: absolute;
        inset: 0;
        background: linear-gradient(
            to bottom,
            rgba(0, 0, 0, 0.15) 0%,
            rgba(11, 14, 20, 0.75) 45%,
            rgba(11, 14, 20, 0.96) 100%
        );
    }

    > * {
        position: relative;
        z-index: 1;
    }

    .bottom {
        display: flex;
        flex-direction: column;
        gap: 6px;
    }

    &:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 28px rgba(0, 219, 233, 0.15);
    }

    &:hover .view-all {
        gap: 10px;
    }
`;

export const CardTag = styled.span`
    align-self: flex-start;
    font-size: 10px;
    text-transform: uppercase;
    letter-spacing: 1px;
    color: #fff;
    background: rgba(0, 0, 0, 0.45);
    border: 1px solid rgba(255, 255, 255, 0.18);
    padding: 3px 8px;
    border-radius: 2px;
`;

export const CardTitle = styled.h3`
    font-size: 30px;
    color: #00DBE9;
    line-height: 1;
    font-weight: bold;
`;

export const CardDesc = styled.p`
    font-size: 13px;
    color: rgba(255, 255, 255, 0.58);
    line-height: 1.5;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
`;

export const CardViewAll = styled.span`
    font-size: 11px;
    color: #00DBE9;
    text-transform: uppercase;
    letter-spacing: 1.5px;
    display: flex;
    align-items: center;
    gap: 6px;
    margin-top: 6px;
    transition: gap 0.2s;
`;
