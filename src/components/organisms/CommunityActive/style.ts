import styled from "styled-components";
import { colors } from "../../../style";

export const Wrapper = styled.div`
    display: flex;
    flex-direction: column;
    gap: 20px;
`;

/* ── Hero ── */
export const HeroBanner = styled.div`
    position: relative;
    border-radius: 8px;
    overflow: hidden;
    height: 210px;
`;

export const HeroImg = styled.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
`;

export const HeroOverlay = styled.div`
    position: absolute;
    inset: 0;
    background: linear-gradient(to right, ${colors.bgDark}e0 45%, transparent);
    padding: 24px;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    gap: 10px;
`;

export const LiveBadge = styled.span`
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: ${colors.accentOrange};
    color: #000;
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 2px;
    padding: 4px 12px;
    border-radius: 20px;
    align-self: flex-start;

    &::before {
        content: '';
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: #000;
    }
`;

export const HeroTitle = styled.h2`
    font-size: 26px;
    font-weight: 900;
    letter-spacing: 3px;
    color: #fff;
    text-transform: uppercase;
    margin: 0;
`;

export const HeroDesc = styled.p`
    font-size: 12px;
    color: #ffffffcc;
    margin: 0;
    max-width: 320px;
    line-height: 1.5;
`;

export const HeroBtn = styled.button`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 20px;
    background: ${colors.cyan};
    border: none;
    color: #000;
    font-family: inherit;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 1.5px;
    cursor: pointer;
    border-radius: 4px;
    align-self: flex-start;
    transition: filter 0.2s;

    &:hover { filter: brightness(1.15); }
    svg { font-size: 18px; }
`;

/* ── Content grid ── */
export const ContentGrid = styled.div`
    display: grid;
    grid-template-columns: 1fr 220px;
    gap: 20px;
    align-items: start;
`;

export const BroadcastsSection = styled.div`
    display: flex;
    flex-direction: column;
    gap: 12px;
`;

export const SectionRow = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;

    h3 {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 12px;
        letter-spacing: 2px;
        color: #fff;
        text-transform: uppercase;
        margin: 0;

        svg { color: ${colors.cyan}; font-size: 18px; }
    }

    span {
        font-size: 10px;
        letter-spacing: 1px;
        color: ${colors.textSubtle};
        cursor: pointer;
        transition: color 0.15s;

        &:hover { color: ${colors.cyan}; }
    }
`;

export const StreamGrid = styled.div`
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
`;

export const StreamCard = styled.div`
    background: ${colors.bgCard};
    border: 1px solid ${colors.border};
    border-radius: 8px;
    overflow: hidden;
    cursor: pointer;
    transition: border-color 0.15s;

    &:hover { border-color: ${colors.cyan}40; }
`;

export const StreamThumb = styled.div`
    position: relative;
    aspect-ratio: 16 / 9;
    overflow: hidden;

    img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.3s;
    }

    &:hover img { transform: scale(1.04); }
`;

export const LiveTag = styled.span`
    position: absolute;
    top: 8px;
    left: 8px;
    background: #FF3B3B;
    color: #fff;
    font-size: 8px;
    font-weight: 700;
    letter-spacing: 1px;
    padding: 2px 6px;
    border-radius: 3px;
`;

export const StreamInfo = styled.div`
    padding: 12px;
`;

export const StreamerRow = styled.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 6px;

    img {
        width: 24px;
        height: 24px;
        border-radius: 50%;
    }

    .name { font-size: 12px; font-weight: 700; color: #fff; }
    .game { font-size: 10px; color: ${colors.textMuted}; }
`;

export const StreamDesc = styled.p`
    font-size: 11px;
    color: ${colors.textMuted};
    margin: 0 0 10px;
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    line-height: 1.4;
`;

export const WatchBtn = styled.button`
    width: 100%;
    padding: 8px;
    background: transparent;
    border: 1px solid ${colors.border};
    color: ${colors.textMuted};
    font-family: inherit;
    font-size: 10px;
    letter-spacing: 1.5px;
    cursor: pointer;
    border-radius: 4px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    transition: all 0.15s;

    &:hover {
        border-color: ${colors.cyan};
        color: ${colors.cyan};
    }
`;

/* ── Right panel ── */
export const RightPanel = styled.div`
    display: flex;
    flex-direction: column;
    gap: 12px;
`;

export const PanelCard = styled.div`
    background: ${colors.bgCard};
    border: 1px solid ${colors.border};
    border-radius: 8px;
    padding: 14px;
    display: flex;
    flex-direction: column;
    gap: 10px;
`;

export const PanelHeader = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 8px;
    border-bottom: 1px solid ${colors.border};

    h4 {
        font-size: 10px;
        letter-spacing: 2px;
        color: #fff;
        text-transform: uppercase;
        margin: 0;
    }

    span {
        font-size: 10px;
        color: ${colors.cyan};
        letter-spacing: 1px;
    }
`;

export const FriendEntry = styled.div`
    display: flex;
    align-items: center;
    gap: 8px;

    img {
        width: 28px;
        height: 28px;
        border-radius: 50%;
        flex-shrink: 0;
    }

    .info {
        flex: 1;
        overflow: hidden;

        .name {
            font-size: 11px;
            color: #fff;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        .status {
            font-size: 10px;
            color: ${colors.textSubtle};
        }
    }

    button {
        padding: 3px 10px;
        background: transparent;
        border: 1px solid ${colors.cyan};
        color: ${colors.cyan};
        font-family: inherit;
        font-size: 9px;
        letter-spacing: 1px;
        cursor: pointer;
        border-radius: 3px;
        flex-shrink: 0;
        transition: all 0.15s;

        &:hover { background: ${colors.cyan}; color: #000; }
    }
`;

export const TournamentCard = styled.div`
    display: flex;
    flex-direction: column;
    gap: 6px;

    .starting {
        font-size: 9px;
        letter-spacing: 1.5px;
        color: ${colors.accentOrange};
        text-transform: uppercase;
    }

    .title {
        font-size: 13px;
        font-weight: 700;
        color: #fff;
    }

    .prize {
        font-size: 10px;
        color: ${colors.textSubtle};
        margin-bottom: 4px;
    }

    button {
        width: 100%;
        padding: 9px;
        background: ${colors.purple};
        border: none;
        color: #fff;
        font-family: inherit;
        font-size: 10px;
        font-weight: 700;
        letter-spacing: 1.5px;
        cursor: pointer;
        border-radius: 4px;
        transition: filter 0.2s;

        &:hover { filter: brightness(1.2); }
    }
`;

export const NeuralLoad = styled.div`
    display: flex;
    flex-direction: column;
    gap: 5px;

    .label {
        font-size: 9px;
        letter-spacing: 2px;
        color: ${colors.textSubtle};
        text-transform: uppercase;
    }

    .bar {
        height: 4px;
        background: ${colors.border};
        border-radius: 2px;
        overflow: hidden;

        .fill {
            height: 100%;
            width: 35%;
            background: linear-gradient(90deg, ${colors.purple}, ${colors.cyan});
            border-radius: 2px;
        }
    }

    .status {
        font-size: 9px;
        letter-spacing: 1px;
        color: ${colors.cyan};
        text-transform: uppercase;
    }
`;
