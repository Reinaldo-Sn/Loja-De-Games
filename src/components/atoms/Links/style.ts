import styled from "styled-components";
import { Link as RouterLink } from "react-router-dom";
import { colors } from "../../../style";

export const Link = styled(RouterLink)`
    color: ${colors.textMuted};
    text-decoration: none;
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 0.5px;
    padding: 4px 0;
    position: relative;
    transition: color 0.15s;

    &::after {
        content: '';
        position: absolute;
        bottom: 0;
        left: 0;
        width: 0;
        height: 1px;
        background: ${colors.cyan};
        transition: width 0.2s;
    }

    &:hover {
        color: #fff;
        &::after { width: 100%; }
    }
`