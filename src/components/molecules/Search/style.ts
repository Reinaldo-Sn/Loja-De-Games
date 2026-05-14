import styled from "styled-components";
import { colors } from "../../../style";

export const SearchWrapper = styled.div`
    position: relative;
    display: flex;
    align-items: center;

    svg {
        position: absolute;
        left: 10px;
        color: ${colors.textSubtle};
        font-size: 16px;
        pointer-events: none;
    }
`;

export const SearchInput = styled.input`
    width: 200px;
    background-color: ${colors.bgDark};
    padding: 8px 12px 8px 32px;
    color: #fff;
    font-size: 13px;
    border: 1px solid ${colors.border};
    border-radius: 6px;
    transition: border-color 0.15s, width 0.2s;
    outline: none;

    &::placeholder {
        color: ${colors.textSubtle};
    }

    &:focus {
        border-color: ${colors.cyan}60;
        width: 240px;
    }
`;
