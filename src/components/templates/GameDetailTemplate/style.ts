import styled from "styled-components";

export const DetailTemplateContainer = styled.div`
    background-color: #0B0E14;
    min-height: 100vh;
`;

export const HeroSection = styled.section<{ $image: string }>`
    height: 60vh;
    width: 100%;
    background: linear-gradient(0deg, #0B0E14 0%, rgba(11, 14, 20, 0.4) 100%), url(${({ $image }) => $image});
    background-size: cover;
    background-position: center;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    padding: 0 80px 60px 80px;

    .content {
        max-width: 800px;
        
        .tags {
            display: flex;
            gap: 8px;
            margin-bottom: 16px;
            span {
                font-size: 10px;
                text-transform: uppercase;
                letter-spacing: 1px;
                border: 1px solid #ffffff30;
                padding: 4px 10px;
                color: #ffffff80;
                border-radius: 2px;
            }
        }

        h1 {
            font-size: 56px;
            color: #fff;
            text-transform: uppercase;
            margin-bottom: 16px;
            letter-spacing: 2px;
        }

        p {
            color: #ffffffb3;
            font-size: 16px;
            line-height: 1.6;
            margin-bottom: 32px;
        }
    }
`;

export const MainGrid = styled.div`
    display: grid;
    grid-template-columns: 1fr 350px;
    gap: 48px;
    max-width: 1400px;
    margin: 0 auto;
    padding: 60px 80px;

    @media (max-width: 1100px) {
        grid-template-columns: 1fr;
    }
`;

export const LeftColumn = styled.div`
    display: flex;
    flex-direction: column;
    gap: 48px;
`;

export const RightColumn = styled.div`
    display: flex;
    flex-direction: column;
    gap: 32px;
`;

export const MediaGallery = styled.div`
    .main-view {
        width: 100%;
        aspect-ratio: 16/9;
        background-color: #000;
        border-radius: 8px;
        margin-bottom: 16px;
        overflow: hidden;
        position: relative;
        
        img { width: 100%; height: 100%; object-fit: cover; opacity: 0.8; }
        
        .play-btn {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            font-size: 64px;
            color: #00DBE9;
            cursor: pointer;
        }
    }

    .thumbnails {
        display: flex;
        gap: 12px;
        img {
            width: 120px;
            aspect-ratio: 16/9;
            object-fit: cover;
            border-radius: 4px;
            cursor: pointer;
            opacity: 0.5;
            border: 1px solid transparent;
            &:hover { opacity: 1; }
            &.active { opacity: 1; border-color: #00DBE9; }
        }
    }
`;

export const InfoSection = styled.div`
    h2 {
        color: #fff;
        font-size: 18px;
        text-transform: uppercase;
        letter-spacing: 1px;
        margin-bottom: 24px;
        border-left: 3px solid #00DBE9;
        padding-left: 16px;
    }

    .text-content {
        color: #ffffffa0;
        font-size: 15px;
        line-height: 1.7;
        
        ul {
            margin-top: 24px;
            list-style: none;
            li {
                margin-bottom: 12px;
                display: flex;
                gap: 12px;
                &::before { content: "•"; color: #00DBE9; }
            }
        }
    }
`;

export const PurchaseCard = styled.div`
    background-color: #122131;
    border: 1px solid #ffffff10;
    border-radius: 8px;
    padding: 32px;
    display: flex;
    flex-direction: column;
    gap: 24px;

    .price-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        
        .price {
            font-size: 32px;
            color: #fff;
            font-weight: bold;
        }

        .discount {
            background-color: #00DBE9;
            color: #000;
            padding: 4px 8px;
            border-radius: 2px;
            font-size: 12px;
            font-weight: bold;
        }
    }

    .meta-list {
        display: flex;
        flex-direction: column;
        gap: 12px;
        border-top: 1px solid #ffffff05;
        padding-top: 24px;
        
        .item {
            display: flex;
            justify-content: space-between;
            font-size: 13px;
            .label { color: #ffffff40; }
            .value { color: #fff; }
        }
    }

    button {
        background-color: #00DBE9;
        color: #000;
        border: none;
        padding: 16px;
        border-radius: 4px;
        font-weight: bold;
        font-family: inherit;
        font-size: 16px;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 12px;
        transition: background-color 0.2s;
        &:hover { background-color: #7DF4FF; }
    }

    .wishlist {
        text-align: center;
        color: #00DBE9;
        font-size: 13px;
        text-decoration: underline;
        cursor: pointer;
    }
`;
