import styled from "styled-components";

type StyledButtonProps = {
    variant: "text" | "icon";
    $secondary?: boolean;
};

export const StyledButton = styled.button<StyledButtonProps>`
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: transparent;
    border: none;
    color: #fff;
    cursor: pointer;
    font-size: 24px;

    ${({ variant }) => variant === "text" && `
        background-color: #7DF4FF;
        padding: 12px 24px;
        font-size: 16px;
        color: #000;
    `}

    ${({ variant, $secondary }) => variant === "text" && $secondary && `
        background-color: transparent;
        border: 1px solid #7DF4FF;
        color: #7DF4FF;
    `}
`;
