import styled from "styled-components";

export const RecentCardContainer = styled.div`
    background-color: #122131;
    border: 1px solid #ffffff10;
    border-radius: 8px;
    padding: 24px;
    display: flex;
    gap: 24px;
    flex: 1;
    transition: transform 0.2s;

    &:hover {
        transform: translateY(-4px);
    }

    img {
        width: 120px;
        height: 120px;
        border-radius: 4px;
        object-fit: cover;
    }

    .info {
        flex: 1;
        display: flex;
        flex-direction: column;
        justify-content: space-between;

        h3 {
            color: #fff;
            font-size: 20px;
            margin-bottom: 4px;
        }

        .last-played {
            color: #ffffff40;
            font-size: 12px;
            margin-bottom: 16px;
        }

        .progress-section {
            .label-row {
                display: flex;
                justify-content: space-between;
                font-size: 11px;
                color: #ffffff60;
                margin-bottom: 8px;
            }
            .progress-bar {
                height: 4px;
                background-color: #ffffff10;
                border-radius: 2px;
                overflow: hidden;
                .fill {
                    height: 100%;
                    background: linear-gradient(90deg, #00DBE9, #DCB8FF);
                }
            }
        }
    }

    button {
        align-self: flex-end;
        background-color: #00DBE9;
        color: #000;
        border: none;
        padding: 10px 20px;
        border-radius: 4px;
        font-weight: bold;
        font-family: inherit;
        font-size: 12px;
        cursor: pointer;
        transition: background-color 0.2s;

        &:hover {
            background-color: #7DF4FF;
        }
    }
`;
