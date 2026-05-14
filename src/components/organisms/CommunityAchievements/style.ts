import styled from "styled-components";
import { colors } from "../../../style";

export const RARITY = {
    common:  "#ffffff60",
    rare:    colors.cyan,
    epic:    colors.purple,
    mythic:  colors.accentYellow,
    locked:  colors.textSubtle,
} as const;

type RarityKey = keyof typeof RARITY;

export const Wrapper = styled.div`
    display: flex;
    flex-direction: column;
    gap: 20px;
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
        max-width: 500px;
        line-height: 1.5;
    }
`;

export const StatsRow = styled.div`
    display: flex;
    gap: 40px;
`;

export const StatItem = styled.div`
    .label {
        font-size: 9px;
        letter-spacing: 2px;
        color: ${colors.textSubtle};
        text-transform: uppercase;
        margin-bottom: 4px;
    }
    .value {
        font-size: 22px;
        font-weight: 900;
        color: ${colors.cyan};
        letter-spacing: 1px;
    }
    .sub {
        font-size: 12px;
        color: ${colors.textSubtle};
        font-weight: 400;
    }
`;

export const MainGrid = styled.div`
    display: grid;
    grid-template-columns: 1fr 260px;
    gap: 16px;
    align-items: start;
`;

export const LeftCol = styled.div`
    display: flex;
    flex-direction: column;
    gap: 12px;
`;

export const FilterRow = styled.div`
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
`;

export const RarityTab = styled.button<{ $active: boolean; $rarity: RarityKey }>`
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 6px 14px;
    background: transparent;
    border: 1px solid ${({ $active, $rarity }) => ($active ? RARITY[$rarity] : colors.border)};
    color: ${({ $active, $rarity }) => ($active ? RARITY[$rarity] : colors.textMuted)};
    font-family: inherit;
    font-size: 10px;
    letter-spacing: 1px;
    cursor: pointer;
    border-radius: 20px;
    transition: all 0.15s;

    .dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: ${({ $rarity }) => RARITY[$rarity]};
    }

    &:hover { border-color: ${({ $rarity }) => RARITY[$rarity]}; color: ${({ $rarity }) => RARITY[$rarity]}; }
`;

export const SortBtn = styled.button`
    margin-left: auto;
    padding: 6px 12px;
    background: transparent;
    border: 1px solid ${colors.border};
    color: ${colors.textMuted};
    font-family: inherit;
    font-size: 10px;
    letter-spacing: 1px;
    cursor: pointer;
    border-radius: 4px;
    transition: all 0.15s;

    &:hover { border-color: ${colors.cyan}; color: ${colors.cyan}; }
`;

export const AchievementList = styled.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
`;

export const AchievementRow = styled.div<{ $rarity: RarityKey }>`
    display: flex;
    align-items: center;
    gap: 12px;
    background: ${colors.bgCard};
    border: 1px solid ${colors.border};
    border-left: 3px solid ${({ $rarity }) => RARITY[$rarity]};
    border-radius: 8px;
    padding: 12px 14px;
    transition: border-color 0.15s;

    &:hover { border-color: ${({ $rarity }) => RARITY[$rarity]}60; }
`;

export const AchIcon = styled.div<{ $rarity: RarityKey }>`
    width: 40px;
    height: 40px;
    border-radius: 6px;
    background: ${({ $rarity }) => `${RARITY[$rarity]}18`};
    border: 1px solid ${({ $rarity }) => `${RARITY[$rarity]}30`};
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
    color: ${({ $rarity }) => RARITY[$rarity]};
    flex-shrink: 0;
`;

export const AchInfo = styled.div`
    flex: 1;
    min-width: 0;

    h4 {
        font-size: 13px;
        font-weight: 700;
        letter-spacing: 1px;
        color: #fff;
        text-transform: uppercase;
        margin: 0 0 3px;
    }
    p {
        font-size: 11px;
        color: ${colors.textMuted};
        margin: 0;
    }
`;

export const AchMeta = styled.div`
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 5px;
    flex-shrink: 0;
    min-width: 110px;
`;

export const RarityLabel = styled.span<{ $rarity: RarityKey }>`
    font-size: 9px;
    letter-spacing: 2px;
    color: ${({ $rarity }) => RARITY[$rarity]};
    text-transform: uppercase;
`;

export const UnlockDate = styled.span`
    font-size: 10px;
    color: ${colors.textSubtle};
    text-align: right;
`;

export const ProgressMini = styled.div`
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 3px;

    .bar {
        width: 100px;
        height: 3px;
        background: ${colors.border};
        border-radius: 2px;
        overflow: hidden;

        .fill {
            height: 100%;
            background: ${colors.purple};
            border-radius: 2px;
        }
    }
    .pct { font-size: 10px; color: ${colors.textSubtle}; }
`;

/* ── Right column ── */
export const RightCol = styled.div`
    display: flex;
    flex-direction: column;
    gap: 12px;
`;

export const PanelCard = styled.div`
    background: ${colors.bgCard};
    border: 1px solid ${colors.border};
    border-radius: 8px;
    padding: 14px 16px;
    display: flex;
    flex-direction: column;
    gap: 10px;
`;

export const PanelLabel = styled.span`
    font-size: 9px;
    letter-spacing: 2px;
    color: ${colors.textSubtle};
    text-transform: uppercase;
`;

export const PursuitHeader = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: flex-start;

    h4 {
        font-size: 14px;
        font-weight: 700;
        letter-spacing: 1px;
        color: #fff;
        margin: 0;
    }
    svg { color: ${colors.cyan}; font-size: 18px; flex-shrink: 0; }
`;

export const PursuitProgress = styled.div`
    .meta {
        display: flex;
        justify-content: space-between;
        font-size: 10px;
        color: ${colors.textSubtle};
        margin-bottom: 5px;
    }
    .bar {
        height: 4px;
        background: ${colors.border};
        border-radius: 2px;
        overflow: hidden;

        .fill {
            height: 100%;
            background: linear-gradient(90deg, ${colors.purple}, ${colors.cyan});
            border-radius: 2px;
        }
    }
`;

export const ResumeBtn = styled.button`
    width: 100%;
    padding: 10px;
    background: ${colors.cyan};
    border: none;
    color: #000;
    font-family: inherit;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 1.5px;
    cursor: pointer;
    border-radius: 4px;
    transition: filter 0.2s;

    &:hover { filter: brightness(1.15); }
`;

export const RivalRow = styled.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 8px;

    img { width: 32px; height: 32px; border-radius: 50%; }
    .name { font-size: 13px; color: #fff; font-weight: 700; margin: 0 0 2px; }
    .title { font-size: 10px; color: ${colors.textSubtle}; }
`;

export const GameLabel = styled.p`
    font-size: 9px;
    letter-spacing: 1.5px;
    color: ${colors.textSubtle};
    text-transform: uppercase;
    margin: 0 0 8px;
`;

export const CompareBar = styled.div<{ $you?: boolean }>`
    margin-bottom: 6px;

    .meta {
        display: flex;
        justify-content: space-between;
        font-size: 10px;
        color: ${({ $you }) => ($you ? "#fff" : colors.textMuted)};
        margin-bottom: 3px;
    }
    .bar {
        height: 4px;
        background: ${colors.border};
        border-radius: 2px;
        overflow: hidden;

        .fill {
            height: 100%;
            background: ${({ $you }) => ($you ? colors.cyan : colors.purple)};
            border-radius: 2px;
        }
    }
`;

export const ChallengeBtn = styled.button`
    width: 100%;
    margin-top: 4px;
    padding: 8px;
    background: transparent;
    border: 1px solid ${colors.border};
    color: ${colors.textMuted};
    font-family: inherit;
    font-size: 10px;
    letter-spacing: 1.5px;
    cursor: pointer;
    border-radius: 4px;
    transition: all 0.15s;

    &:hover { border-color: ${colors.cyan}; color: ${colors.cyan}; }
`;

export const ShowcaseLabel = styled.p`
    font-size: 9px;
    letter-spacing: 2px;
    color: ${colors.textSubtle};
    text-transform: uppercase;
    margin: 0 0 8px;
`;

export const ShowcaseGrid = styled.div`
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 6px;
`;

export const ShowcaseItem = styled.div<{ $empty?: boolean }>`
    aspect-ratio: 1;
    border-radius: 6px;
    background: ${({ $empty }) => ($empty ? "transparent" : `${colors.purple}18`)};
    border: 1px solid ${({ $empty }) => ($empty ? colors.border : `${colors.purple}30`)};
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 22px;
    color: ${({ $empty }) => ($empty ? colors.textSubtle : colors.purple)};
    transition: border-color 0.15s;

    &:hover { border-color: ${colors.purple}60; }
`;
