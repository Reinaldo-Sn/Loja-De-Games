import styled from "styled-components";

export const StoreCardContainer = styled.div`
    position: relative;
    aspect-ratio: 1 / 1;
    border-radius: 8px;
    overflow: hidden;
    background-color: #122131;
    border: 1px solid #ffffff05;
    transition: transform 0.3s;
    cursor: pointer;

    &:hover {
        transform: scale(1.02);
        border-color: #00DBE930;
    }

    .background-img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        opacity: 0.8;
    }

    .badge {
        position: absolute;
        top: 16px;
        right: 16px;
        background-color: #00DBE9;
        color: #000;
        padding: 4px 8px;
        border-radius: 2px;
        font-size: 10px;
        font-weight: bold;
        z-index: 5;

        &.sale {
            background-color: #7701D0;
            color: #fff;
        }
    }

    .overlay {
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        padding: 24px;
        background: linear-gradient(0deg, rgba(11, 14, 20, 0.9) 0%, rgba(11, 14, 20, 0) 100%);
        display: flex;
        flex-direction: column;
        gap: 8px;

        h3 {
            color: #fff;
            font-size: 18px;
            margin: 0;
        }

        .rating {
            display: flex;
            gap: 4px;
            color: #00DBE9;
            font-size: 12px;
        }

        .price-row {
            display: flex;
            align-items: center;
            gap: 12px;
            
            .current {
                color: #fff;
                font-weight: bold;
                font-size: 14px;
            }

            .original {
                color: #ffffff40;
                text-decoration: line-through;
                font-size: 12px;
            }
        }
    }
`;
