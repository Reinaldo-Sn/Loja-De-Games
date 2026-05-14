import styled from "styled-components";

export const PriceContainer = styled.div`
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
`;

export const DiscountBadge = styled.span`
    background-color: #7701D0;
    color: #fff;
    font-size: 12px;
    font-weight: bold;
    padding: 2px 6px;
`;

export const OriginalPrice = styled.span`
    color: #ffffff60;
    font-size: 13px;
    text-decoration: line-through;
`;

export const SalePrice = styled.span<{ $onSale: boolean }>`
    color: ${({ $onSale }) => ($onSale ? "#00DBE9" : "#fff")};
    font-size: 16px;
    font-weight: bold;
`;
