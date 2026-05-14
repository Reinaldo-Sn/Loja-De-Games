import styled from "styled-components";
import { colors } from "../../../style";

export const GameListContainer = styled.nav`
    display: flex;
    flex-direction: column;
    background-color: ${colors.bgDark};
    height: 100%;
    overflow-y: auto;
    padding-bottom: 16px;

    &::-webkit-scrollbar { width: 3px; }
    &::-webkit-scrollbar-track { background: transparent; }
    &::-webkit-scrollbar-thumb { background: ${colors.border}; border-radius: 4px; }
`;

export const Section = styled.div`
    & + & {
        padding-top: 8px;
        border-top: 1px solid ${colors.border};
    }
`;

export const SectionHeader = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 16px 6px;
    font-size: 9px;
    letter-spacing: 2.5px;
    color: ${colors.textSubtle};
    text-transform: uppercase;

    span {
        letter-spacing: 0;
        color: ${colors.textSubtle};
        opacity: 0.6;
    }
`;

export const GameItem = styled.div<{ $active: boolean; $color: string }>`
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 16px;
    font-size: 12px;
    color: ${({ $active }) => ($active ? "#ffffff" : colors.textMuted)};
    background-color: ${({ $active }) => ($active ? `${colors.bgCard}` : "transparent")};
    border-left: 2px solid ${({ $active, $color }) => ($active ? $color : "transparent")};
    border-radius: 0 4px 4px 0;
    cursor: pointer;
    transition: all 0.12s;
    overflow: hidden;

    &:hover {
        background-color: ${colors.bgCard};
        color: #fff;
        opacity: 0.85;
    }

    .dot {
        flex-shrink: 0;
        width: 8px;
        height: 8px;
        border-radius: 2px;
        background-color: ${({ $color }) => $color};
    }

    span:last-child {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }
`;
