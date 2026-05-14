import styled from "styled-components";
import { colors } from "../../../style";

export const NavBarContainer = styled.nav`
    background-color: ${colors.bgCard};
    border-bottom: 1px solid ${colors.border};
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 40px;
    height: 64px;
    position: sticky;
    top: 0;
    z-index: 100;
`;

export const NavBarLinks = styled.div`
    display: flex;
    gap: 28px;
    align-items: center;

    img {
        max-width: 40px;
        margin-right: 8px;
    }
`;

export const NavBarButtons = styled.div`
    display: flex;
    gap: 8px;
    align-items: center;
`;

export const NavIconBtn = styled.button`
    width: 36px;
    height: 36px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: transparent;
    border: 1px solid ${colors.border};
    border-radius: 8px;
    color: ${colors.textMuted};
    font-size: 18px;
    cursor: pointer;
    transition: all 0.15s;

    &:hover {
        border-color: ${colors.cyan}60;
        color: ${colors.cyan};
    }
`;

export const NavAvatar = styled.img`
    width: 34px;
    height: 34px;
    border-radius: 6px;
    border: 1px solid ${colors.border};
    cursor: pointer;
    margin-left: 4px;
    transition: border-color 0.15s;

    &:hover { border-color: ${colors.cyan}; }
`;
