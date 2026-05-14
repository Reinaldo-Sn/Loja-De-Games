import styled from "styled-components";

export const PostBoxContainer = styled.div`
    background-color: #122131;
    border: 1px solid #ffffff10;
    border-radius: 8px;
    padding: 24px;
    display: flex;
    flex-direction: column;
    gap: 20px;
    margin-bottom: 24px;
`;

export const PostBoxHeader = styled.div`
    display: flex;
    gap: 16px;

    img {
        width: 48px;
        height: 48px;
        border-radius: 8px;
        object-fit: cover;
    }

    textarea {
        flex: 1;
        background-color: transparent;
        border: 1px solid #ffffff05;
        border-radius: 4px;
        padding: 12px;
        color: #fff;
        font-family: inherit;
        resize: none;
        height: 80px;
        font-size: 14px;

        &:focus {
            outline: none;
            border-color: #00DBE930;
        }

        &::placeholder {
            color: #ffffff20;
        }
    }
`;

export const PostBoxFooter = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;

    .actions {
        display: flex;
        gap: 16px;
        color: #00DBE9;
        font-size: 24px;
        
        svg {
            cursor: pointer;
            transition: color 0.2s;
            &:hover {
                color: #7DF4FF;
            }
        }
    }

    button {
        display: flex;
        align-items: center;
        gap: 8px;
        background-color: #00DBE9;
        color: #000;
        border: none;
        padding: 10px 24px;
        border-radius: 4px;
        font-weight: bold;
        font-family: inherit;
        cursor: pointer;
        transition: background-color 0.2s;

        &:hover {
            background-color: #7DF4FF;
        }
    }
`;
