import styled from "styled-components";

export const CategoriesHeader = styled.div`
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    margin-bottom: 32px;

    h1 {
        font-size: 32px;
        color: #fff;
        margin-bottom: 8px;
    }

    p {
        font-size: 14px;
        color: rgba(255, 255, 255, 0.45);
    }
`;

export const SortRow = styled.div`
    display: flex;
    align-items: center;
    gap: 10px;
    flex-shrink: 0;

    span {
        font-size: 11px;
        color: rgba(255, 255, 255, 0.45);
        letter-spacing: 1px;
        text-transform: uppercase;
    }
`;

export const SortSelect = styled.select`
    background: #122131;
    color: #fff;
    border: 1px solid rgba(255, 255, 255, 0.1);
    padding: 8px 36px 8px 12px;
    font-family: inherit;
    font-size: 13px;
    border-radius: 2px;
    cursor: pointer;
    appearance: none;
    -webkit-appearance: none;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath fill='%2300DBE9' d='M0 0l6 8 6-8z'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 12px center;
    min-width: 150px;
    outline: none;

    option {
        background: #0B0E14;
    }

    &:focus {
        border-color: #00DBE940;
    }
`;

export const CategoriesMain = styled.div`
    flex: 1;
    min-width: 0;
`;

export const CategoriesGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
`;
