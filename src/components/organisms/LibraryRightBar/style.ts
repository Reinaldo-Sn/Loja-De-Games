import styled from "styled-components";
import { colors } from "../../../style";

export const RightBarContainer = styled.aside`
    display: flex;
    flex-direction: column;
    gap: 16px;
    background-color: ${colors.bgDark};
    height: 100%;
    overflow-y: auto;
    padding: 16px;

    &::-webkit-scrollbar { width: 3px; }
    &::-webkit-scrollbar-track { background: transparent; }
    &::-webkit-scrollbar-thumb { background: ${colors.border}; border-radius: 4px; }
`;

export const SectionCard = styled.div`
    background-color: ${colors.bgCard};
    border: 1px solid ${colors.border};
    border-radius: 8px;
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 12px;
`;

export const SectionTitle = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 10px;
    letter-spacing: 2px;
    color: ${colors.textSubtle};
    text-transform: uppercase;
    padding-bottom: 10px;
    border-bottom: 1px solid ${colors.border};

    span {
        color: ${colors.cyan};
        letter-spacing: 1px;
    }
`;

export const FriendItem = styled.div`
    display: flex;
    align-items: center;
    gap: 10px;

    img {
        width: 34px;
        height: 34px;
        border-radius: 50%;
        background-color: ${colors.border};
        flex-shrink: 0;
    }

    .info {
        flex: 1;
        overflow: hidden;

        h5 {
            margin: 0 0 2px;
            font-size: 12px;
            color: #fff;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        span {
            font-size: 11px;
            color: ${colors.textSubtle};
        }
    }
`;

export const StatusBadge = styled.span<{ $online: boolean }>`
    font-size: 8px;
    letter-spacing: 1.5px;
    padding: 2px 6px;
    border-radius: 4px;
    flex-shrink: 0;
    background-color: ${({ $online }) => ($online ? `${colors.cyan}15` : "transparent")};
    border: 1px solid ${({ $online }) => ($online ? `${colors.cyan}50` : colors.border)};
    color: ${({ $online }) => ($online ? colors.cyan : colors.textSubtle)};
`;

export const AvatarRow = styled.div`
    display: flex;
    align-items: center;
    gap: 4px;

    .more {
        width: 28px;
        height: 28px;
        border-radius: 50%;
        background-color: ${colors.bgDark};
        border: 1px solid ${colors.border};
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 10px;
        color: ${colors.textSubtle};
        flex-shrink: 0;
    }
`;

export const AvatarCircle = styled.img`
    width: 28px;
    height: 28px;
    border-radius: 50%;
    background-color: ${colors.border};
    border: 1px solid ${colors.border};
    flex-shrink: 0;
`;

export const ViewBtn = styled.button`
    width: 100%;
    padding: 10px;
    background: transparent;
    border: 1px solid ${colors.border};
    color: ${colors.textSubtle};
    font-family: inherit;
    font-size: 10px;
    letter-spacing: 2px;
    cursor: pointer;
    border-radius: 4px;
    transition: all 0.15s;

    &:hover {
        border-color: ${colors.cyan};
        color: ${colors.cyan};
    }
`;

export const AchievementItem = styled.div`
    display: flex;
    align-items: flex-start;
    gap: 12px;

    .info {
        flex: 1;
        overflow: hidden;

        h5 {
            margin: 0 0 4px;
            font-size: 12px;
            color: #fff;
        }

        span {
            font-size: 11px;
            color: ${colors.textSubtle};
            line-height: 1.4;
        }
    }
`;

export const AchievementIcon = styled.div<{ $variant: "trophy" | "bolt" }>`
    width: 36px;
    height: 36px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
    flex-shrink: 0;
    background-color: ${({ $variant }) =>
        $variant === "trophy" ? `${colors.accentYellow}18` : `${colors.cyan}18`};
    color: ${({ $variant }) =>
        $variant === "trophy" ? colors.accentYellow : colors.cyan};
    border: 1px solid ${({ $variant }) =>
        $variant === "trophy" ? `${colors.accentYellow}28` : `${colors.cyan}28`};
`;
