import styled from "styled-components";
import { colors } from "../../../style";

export const Wrapper = styled.div`
    display: flex;
    flex-direction: column;
    gap: 24px;
`;

export const PageHeader = styled.div`
    h2 {
        font-size: 28px;
        font-weight: 900;
        letter-spacing: 3px;
        color: ${colors.cyan};
        text-transform: uppercase;
        margin: 0 0 6px;
    }
    p {
        font-size: 12px;
        color: ${colors.textMuted};
        margin: 0;
    }
`;

export const FilterRow = styled.div`
    display: flex;
    gap: 8px;
`;

export const FilterTab = styled.button<{ $active: boolean }>`
    padding: 6px 18px;
    border-radius: 20px;
    font-family: inherit;
    font-size: 11px;
    letter-spacing: 1px;
    cursor: pointer;
    transition: all 0.15s;
    background: ${({ $active }) => ($active ? colors.cyan : "transparent")};
    border: 1px solid ${({ $active }) => ($active ? colors.cyan : colors.border)};
    color: ${({ $active }) => ($active ? "#000" : colors.textMuted)};
    font-weight: ${({ $active }) => ($active ? "700" : "400")};

    &:hover {
        border-color: ${colors.cyan};
        color: ${({ $active }) => ($active ? "#000" : colors.cyan)};
    }
`;

export const Timeline = styled.div`
    display: flex;
    flex-direction: column;
    position: relative;
    padding-left: 4px;

    &::before {
        content: '';
        position: absolute;
        left: 7px;
        top: 14px;
        bottom: 14px;
        width: 1px;
        background: ${colors.border};
    }
`;

export const TimelineEntry = styled.div`
    display: flex;
    gap: 20px;
    padding-bottom: 12px;
    position: relative;

    &:last-child { padding-bottom: 0; }
`;

export const Dot = styled.div<{ $color: string }>`
    width: 14px;
    height: 14px;
    border-radius: 50%;
    border: 2px solid ${({ $color }) => $color};
    background: ${colors.bgDark};
    flex-shrink: 0;
    margin-top: 18px;
    position: relative;
    z-index: 1;
    box-shadow: 0 0 6px ${({ $color }) => $color}60;
`;

export const ItemCard = styled.div`
    flex: 1;
    display: flex;
    align-items: center;
    gap: 16px;
    background: ${colors.bgCard};
    border: 1px solid ${colors.border};
    border-radius: 8px;
    padding: 14px 16px;
    transition: border-color 0.15s;

    &:hover { border-color: ${colors.cyan}30; }
`;

export const ItemThumbnail = styled.img`
    width: 64px;
    height: 64px;
    border-radius: 6px;
    object-fit: cover;
    flex-shrink: 0;
`;

export const ItemBody = styled.div`
    flex: 1;
    min-width: 0;
`;

export const CategoryTag = styled.span<{ $color: string }>`
    font-size: 9px;
    letter-spacing: 2px;
    color: ${({ $color }) => $color};
    text-transform: uppercase;
    display: block;
    margin-bottom: 4px;
`;

export const ItemTitle = styled.h4`
    font-size: 14px;
    color: #fff;
    margin: 0 0 4px;
`;

export const ItemDesc = styled.p`
    font-size: 12px;
    color: ${colors.textMuted};
    margin: 0;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
`;

export const ItemMeta = styled.div`
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 8px;
    flex-shrink: 0;
`;

export const TimeStamp = styled.span`
    font-size: 10px;
    color: ${colors.textSubtle};
    letter-spacing: 1px;
    white-space: nowrap;
`;

export const ActionBtn = styled.button`
    padding: 6px 14px;
    background: transparent;
    border: 1px solid ${colors.cyan};
    color: ${colors.cyan};
    font-family: inherit;
    font-size: 10px;
    letter-spacing: 1.5px;
    cursor: pointer;
    border-radius: 4px;
    transition: all 0.15s;
    white-space: nowrap;

    &:hover {
        background: ${colors.cyan};
        color: #000;
    }
`;
