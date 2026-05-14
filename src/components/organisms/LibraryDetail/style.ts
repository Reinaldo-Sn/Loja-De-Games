import styled from "styled-components";
import { colors } from "../../../style";

export const DetailContainer = styled.div`
    display: flex;
    flex-direction: column;
    height: 100%;
    overflow-y: auto;
    background-color: ${colors.bgDark};

    &::-webkit-scrollbar { width: 4px; }
    &::-webkit-scrollbar-track { background: transparent; }
    &::-webkit-scrollbar-thumb { background: ${colors.border}; border-radius: 4px; }
`;

export const Banner = styled.div`
    position: relative;
    width: 100%;
    height: 300px;
    flex-shrink: 0;
    overflow: hidden;
`;

export const BannerImg = styled.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center top;
`;

export const BannerOverlay = styled.div`
    position: absolute;
    inset: 0;
    background: linear-gradient(to bottom, transparent 40%, ${colors.bgDark} 100%);
`;

export const GameTitle = styled.h1`
    padding: 16px 24px 12px;
    font-size: 30px;
    font-weight: 900;
    color: #fff;
    letter-spacing: 3px;
    text-transform: uppercase;
    margin: 0;
    line-height: 1;

    .accent { color: ${colors.cyan}; }
`;

export const ControlsRow = styled.div`
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 0 24px 16px;
    border-bottom: 1px solid ${colors.border};

    .play-group {
        display: flex;
        flex-shrink: 0;
    }
`;

export const PlayBtn = styled.button<{ $installed: boolean }>`
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 10px 20px;
    background-color: ${({ $installed }) => ($installed ? colors.cyan : colors.purple)};
    border: none;
    color: #000;
    font-family: inherit;
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 1.5px;
    cursor: pointer;
    border-radius: 4px 0 0 4px;
    transition: filter 0.2s;

    &:hover { filter: brightness(1.15); }

    svg { font-size: 20px; }
`;

export const PlayDropdown = styled.button`
    display: flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    background-color: ${colors.bgCard};
    border: 1px solid ${colors.border};
    border-left: none;
    color: ${colors.cyan};
    cursor: pointer;
    border-radius: 0 4px 4px 0;
    transition: background-color 0.2s;

    &:hover { background-color: ${colors.bgCard}; filter: brightness(1.2); }

    svg { font-size: 20px; }
`;

export const StatsGroup = styled.div`
    display: flex;
    gap: 24px;
    flex: 1;
`;

export const StatBlock = styled.div`
    display: flex;
    flex-direction: column;
    gap: 5px;

    .label {
        font-size: 9px;
        letter-spacing: 1.5px;
        color: ${colors.textSubtle};
        text-transform: uppercase;
    }

    .value {
        font-size: 13px;
        color: #fff;
        font-weight: 600;
    }
`;

export const AchievementBar = styled.div`
    width: 120px;
    height: 4px;
    background-color: ${colors.border};
    border-radius: 2px;
    overflow: hidden;

    .fill {
        height: 100%;
        background: linear-gradient(90deg, ${colors.purple}, ${colors.cyan});
        border-radius: 2px;
        transition: width 0.4s;
    }
`;

export const ActionIcons = styled.div`
    display: flex;
    gap: 4px;
    margin-left: auto;
    flex-shrink: 0;
`;

export const ActionIconBtn = styled.button`
    width: 36px;
    height: 36px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: ${colors.bgCard};
    border: 1px solid ${colors.border};
    color: ${colors.textMuted};
    cursor: pointer;
    border-radius: 8px;
    transition: all 0.15s;
    font-size: 18px;

    &:hover {
        border-color: ${colors.cyan};
        color: ${colors.cyan};
    }
`;

export const TabBar = styled.div`
    display: flex;
    padding: 0 24px;
    border-bottom: 1px solid ${colors.border};
`;

export const TabItem = styled.button<{ $active: boolean }>`
    padding: 14px 0;
    margin-right: 24px;
    background: none;
    border: none;
    border-bottom: 2px solid ${({ $active }) => ($active ? colors.cyan : "transparent")};
    color: ${({ $active }) => ($active ? "#fff" : colors.textSubtle)};
    font-family: inherit;
    font-size: 11px;
    letter-spacing: 1.5px;
    cursor: pointer;
    transition: all 0.15s;
    white-space: nowrap;

    &:hover { color: #fff; }
`;

export const ContentArea = styled.div`
    padding: 24px;
    display: flex;
    flex-direction: column;
    gap: 16px;
`;

export const RecommendCard = styled.div`
    background: ${colors.bgCard};
    border: 1px solid ${colors.border};
    border-radius: 8px;
    padding: 20px 24px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;

    p {
        font-size: 13px;
        color: #ffffffcc;
        margin: 0;
        line-height: 1.6;

        strong { color: #fff; }
    }
`;

export const BtnGroup = styled.div`
    display: flex;
    gap: 8px;
    flex-shrink: 0;
`;

export const VoteBtn = styled.button<{ $variant: "yes" | "no" | "maybe" }>`
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 8px 14px;
    font-family: inherit;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    border-radius: 4px;
    transition: all 0.15s;
    background-color: ${({ $variant }) =>
        $variant === "yes" ? `${colors.cyan}20` : $variant === "no" ? `${colors.accentOrange}20` : "transparent"};
    border: 1px solid ${({ $variant }) =>
        $variant === "yes" ? `${colors.cyan}50` : $variant === "no" ? `${colors.accentOrange}50` : colors.border};
    color: ${({ $variant }) =>
        $variant === "yes" ? colors.cyan : $variant === "no" ? colors.accentOrange : colors.textMuted};

    &:hover {
        filter: brightness(1.2);
    }
`;

export const UpdateSection = styled.div`
    display: flex;
    flex-direction: column;
    gap: 12px;
`;

export const UpdateHeader = styled.p`
    font-size: 10px;
    letter-spacing: 2px;
    color: ${colors.textSubtle};
    text-transform: uppercase;
    margin: 0;
`;

export const UpdateCard = styled.div`
    display: flex;
    background: ${colors.bgCard};
    border: 1px solid ${colors.border};
    border-radius: 8px;
    overflow: hidden;
    transition: border-color 0.15s;

    &:hover { border-color: ${colors.purple}60; }
`;

export const UpdateCardImage = styled.img`
    width: 130px;
    height: 88px;
    object-fit: cover;
    flex-shrink: 0;
`;

export const UpdateCardInfo = styled.div`
    padding: 12px 16px;
    display: flex;
    flex-direction: column;
    gap: 5px;

    .tag {
        font-size: 9px;
        letter-spacing: 2px;
        color: ${colors.purple};
        text-transform: uppercase;
    }

    h4 {
        font-size: 14px;
        color: #fff;
        margin: 0;
    }

    p {
        font-size: 12px;
        color: ${colors.textMuted};
        margin: 0;
        line-height: 1.5;
        overflow: hidden;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
    }
`;

export const PatchItem = styled.div`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 16px;
    background: ${colors.bgCard};
    border: 1px solid ${colors.border};
    border-radius: 8px;
    cursor: pointer;
    transition: border-color 0.15s;

    &:hover { border-color: ${colors.border}; filter: brightness(1.1); }

    svg { font-size: 16px; flex-shrink: 0; color: ${colors.textSubtle}; }

    span {
        font-size: 9px;
        letter-spacing: 2px;
        color: ${colors.textSubtle};
        text-transform: uppercase;
        flex-shrink: 0;
    }

    p {
        font-size: 13px;
        color: #ffffffcc;
        margin: 0;
    }
`;

export const EmptyTab = styled.div`
    color: ${colors.textSubtle};
    padding: 64px 0;
    text-align: center;
    font-size: 13px;
    letter-spacing: 2px;
    text-transform: uppercase;
`;
