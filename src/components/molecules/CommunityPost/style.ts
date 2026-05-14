import styled from "styled-components";

export const PostContainer = styled.article`
    background-color: #122131;
    border: 1px solid #ffffff10;
    border-radius: 8px;
    padding: 24px;
    margin-bottom: 24px;
    display: flex;
    flex-direction: column;
    gap: 16px;
`;

export const PostHeader = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: flex-start;

    .user-info {
        display: flex;
        gap: 12px;
        align-items: center;

        img {
            width: 40px;
            height: 40px;
            border-radius: 8px;
        }

        .name-meta {
            display: flex;
            flex-direction: column;
            
            .name-row {
                display: flex;
                align-items: center;
                gap: 8px;
                h4 { color: #fff; font-size: 14px; }
                .rank {
                    font-size: 9px;
                    background-color: #7701D0;
                    color: #fff;
                    padding: 2px 6px;
                    border-radius: 2px;
                    font-weight: bold;
                }
            }
            .meta {
                font-size: 11px;
                color: #ffffff40;
            }
        }
    }

    .more { color: #ffffff40; cursor: pointer; }
`;

export const PostContent = styled.div`
    p {
        color: #ffffffd0;
        font-size: 14px;
        line-height: 1.6;
        margin-bottom: 12px;
    }

    img {
        width: 100%;
        border-radius: 8px;
        border: 1px solid #ffffff10;
    }
`;

export const PostReview = styled.div`
    display: flex;
    flex-direction: column;
    gap: 12px;

    .rating {
        display: flex;
        gap: 4px;
        color: #00DBE9;
        font-size: 12px;
    }

    h4 {
        color: #00DBE9;
        font-size: 16px;
    }

    .tags {
        display: flex;
        gap: 8px;
        span {
            font-size: 10px;
            background-color: #00DBE920;
            color: #00DBE9;
            padding: 4px 8px;
            border-radius: 4px;
        }
    }
`;

export const PostInteractions = styled.div`
    display: flex;
    justify-content: space-between;
    border-top: 1px solid #ffffff05;
    padding-top: 16px;
    color: #ffffff60;
    font-size: 14px;

    .left {
        display: flex;
        gap: 24px;
        div {
            display: flex;
            align-items: center;
            gap: 8px;
            cursor: pointer;
            &:hover { color: #fff; }
        }
    }

    .share { cursor: pointer; &:hover { color: #fff; } }
`;
