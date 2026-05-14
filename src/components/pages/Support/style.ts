import styled from "styled-components";

export const SupportPage = styled.div`
    min-height: 100vh;
    background-color: #0B0E14;
`;

/* ── HERO ─────────────────────────────────────────────── */

export const SupportHero = styled.section<{ $bg: string }>`
    position: relative;
    height: 320px;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    background-image: url(${({ $bg }) => $bg});
    background-size: cover;
    background-position: center;

    &::after {
        content: "";
        position: absolute;
        inset: 0;
        background: linear-gradient(to bottom, #0B0E14cc 0%, #0B0E14ee 100%);
    }
`;

export const HeroContent = styled.div`
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20px;
    text-align: center;
    padding: 0 24px;

    h1 {
        font-size: 36px;
        color: #fff;
        line-height: 1.3;
        max-width: 600px;
    }
`;

export const HeroSearch = styled.div`
    display: flex;
    align-items: center;
    gap: 12px;
    background-color: #122131;
    border: 1px solid #ffffff15;
    padding: 14px 20px;
    width: 480px;
    transition: border-color 0.2s;

    svg {
        color: #ffffff40;
        font-size: 18px;
        flex-shrink: 0;
    }

    input {
        flex: 1;
        background: none;
        border: none;
        outline: none;
        color: #fff;
        font-family: inherit;
        font-size: 14px;

        &::placeholder {
            color: #ffffff40;
        }
    }

    &:focus-within {
        border-color: #00DBE9;

        svg {
            color: #00DBE9;
        }
    }
`;

/* ── BODY ─────────────────────────────────────────────── */

export const SupportBody = styled.div`
    display: grid;
    grid-template-columns: 1fr 320px;
    gap: 32px;
    max-width: 1100px;
    margin: 0 auto;
    padding: 48px 40px;
`;

/* ── MAIN (esquerda) ──────────────────────────────────── */

export const SupportMain = styled.main`
    h2 {
        font-size: 18px;
        color: #fff;
        margin-bottom: 24px;
    }
`;

export const CategoriesGrid = styled.div`
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
`;

export const CategoryCard = styled.div`
    background-color: #122131;
    padding: 24px;
    cursor: pointer;
    border: 1px solid transparent;
    transition: border-color 0.2s;

    &:hover {
        border-color: #00DBE920;
    }

    h3 {
        color: #fff;
        font-size: 15px;
        margin: 12px 0 6px;
    }

    p {
        color: #ffffff50;
        font-size: 13px;
        line-height: 1.5;
    }
`;

export const CategoryIcon = styled.div<{ $color: string }>`
    width: 40px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: ${({ $color }) => $color}22;
    color: ${({ $color }) => $color};
    font-size: 20px;
`;

/* ── SIDEBAR (direita) ────────────────────────────────── */

export const SupportSidebar = styled.aside`
    display: flex;
    flex-direction: column;
    gap: 12px;
`;

export const ContactPanel = styled.div`
    background-color: #122131;
    padding: 28px 24px;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 10px;

    .icon-wrap {
        width: 48px;
        height: 48px;
        display: flex;
        align-items: center;
        justify-content: center;
        background-color: #00DBE915;
        color: #00DBE9;
        font-size: 24px;
        border-radius: 50%;
        margin-bottom: 4px;
    }

    h3 {
        color: #fff;
        font-size: 16px;
    }

    p {
        color: #ffffff50;
        font-size: 13px;
        line-height: 1.6;

        span {
            color: #00DBE9;
        }
    }
`;

export const ContactButton = styled.button`
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    background-color: #00DBE9;
    color: #0B0E14;
    border: none;
    padding: 12px;
    font-family: inherit;
    font-size: 12px;
    font-weight: bold;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    cursor: pointer;
    margin-top: 6px;
    transition: opacity 0.2s;

    &:hover {
        opacity: 0.85;
    }
`;

export const FeaturedPanel = styled.div`
    background-color: #122131;
    overflow: hidden;

    .panel-header {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 16px 20px;
        border-bottom: 1px solid #ffffff10;
        color: #fff;
        font-size: 13px;
        font-weight: bold;

        svg {
            color: #00DBE9;
        }
    }
`;

export const ArticleLink = styled.a`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 14px 20px;
    color: #ffffff80;
    font-size: 13px;
    text-decoration: none;
    border-bottom: 1px solid #ffffff08;
    transition: color 0.2s, background-color 0.2s;
    cursor: pointer;

    svg {
        flex-shrink: 0;
        color: #ffffff30;
        transition: color 0.2s;
    }

    &:hover {
        color: #fff;
        background-color: #ffffff05;

        svg {
            color: #00DBE9;
        }
    }

    &:last-child {
        border-bottom: none;
    }
`;
