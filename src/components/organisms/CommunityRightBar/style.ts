import styled from "styled-components";

export const RightBarContainer = styled.div`
    display: flex;
    flex-direction: column;
    gap: 24px;
`;

export const SectionCard = styled.div`
    background-color: #122131;
    border: 1px solid #ffffff10;
    border-radius: 8px;
    padding: 24px;

    h4 {
        display: flex;
        align-items: center;
        gap: 12px;
        color: #fff;
        font-size: 14px;
        text-transform: uppercase;
        letter-spacing: 1px;
        margin-bottom: 24px;
        border-bottom: 1px solid #ffffff05;
        padding-bottom: 12px;

        svg {
            color: #00DBE9;
            font-size: 20px;
        }
    }
`;

export const GroupItem = styled.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 16px;

    .icon {
        width: 40px;
        height: 40px;
        background-color: #7701D020;
        border: 1px solid #7701D040;
        border-radius: 4px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #7701D0;
        font-size: 20px;
    }

    .info {
        flex: 1;
        h5 {
            color: #fff;
            font-size: 13px;
            margin-bottom: 2px;
        }
        span {
            color: #ffffff40;
            font-size: 10px;
        }
    }

    button {
        background-color: #1a2c3e;
        border: 1px solid #ffffff10;
        color: #fff;
        padding: 6px 12px;
        border-radius: 4px;
        font-size: 11px;
        cursor: pointer;
        transition: all 0.2s;

        &:hover {
            border-color: #00DBE9;
            color: #00DBE9;
        }
    }
`;

export const TrendingItem = styled.div`
    display: flex;
    gap: 16px;
    margin-bottom: 20px;

    .number {
        font-size: 18px;
        font-weight: bold;
        color: #ffffff20;
    }

    .content {
        h5 {
            color: #fff;
            font-size: 13px;
            margin-bottom: 4px;
        }
        span {
            color: #ffffff40;
            font-size: 11px;
        }
    }
`;
