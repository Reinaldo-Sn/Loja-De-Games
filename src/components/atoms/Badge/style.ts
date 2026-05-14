import styled from "styled-components";

const variantColors: Record<string, string> = {
    new: "#00DBE9",
    sale: "#7701D0",
    featured: "#DCB8FF",
    "coming-soon": "#ffffff30",
};

export const StyledBadge = styled.span<{ $variant: string }>`
    position: absolute;
    top: 12px;
    left: 12px;
    z-index: 5;
    padding: 4px 10px;
    font-size: 10px;
    font-weight: bold;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: #0B0E14;
    background-color: ${({ $variant }) => variantColors[$variant] ?? "#00DBE9"};
`;
