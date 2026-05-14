import styled from "styled-components";

export const FooterContainer = styled.footer`
    background-color: #0B0E14;
    padding: 48px 40px 24px;
    border-top: 1px solid #ffffff10;
`;

export const FooterGrid = styled.div`
    display: grid;
    grid-template-columns: 2fr 1fr 1fr 1fr;
    gap: 40px;
    margin-bottom: 40px;
`;

export const FooterColumn = styled.div`
    display: flex;
    flex-direction: column;
    gap: 12px;

    img {
        max-width: 40px;
        margin-bottom: 8px;
    }

    p {
        color: #ffffff50;
        font-size: 14px;
        line-height: 1.6;
    }

    h4 {
        color: #fff;
        font-size: 13px;
        font-weight: bold;
        letter-spacing: 1px;
        text-transform: uppercase;
        margin-bottom: 4px;
    }

    a {
        color: #ffffff50;
        font-size: 14px;
        text-decoration: none;
        transition: color 0.2s;

        &:hover {
            color: #00DBE9;
        }
    }
`;

export const FooterBottom = styled.div`
    border-top: 1px solid #ffffff10;
    padding-top: 24px;
    text-align: center;

    span {
        color: #ffffff30;
        font-size: 12px;
    }
`;
