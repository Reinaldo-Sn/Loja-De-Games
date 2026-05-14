import styled from "styled-components";
import { colors } from "../../../style";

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
        line-height: 1.5;
        max-width: 500px;
    }
`;

export const SettingsLayout = styled.div`
    display: grid;
    grid-template-columns: 200px 1fr;
    gap: 16px;
    align-items: start;
`;

/* ── Left nav ── */
export const SettingsNav = styled.nav`
    display: flex;
    flex-direction: column;
    gap: 4px;
    background: ${colors.bgCard};
    border: 1px solid ${colors.border};
    border-radius: 8px;
    padding: 8px;
`;

export const NavItem = styled.button<{ $active: boolean }>`
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 12px;
    width: 100%;
    background: ${({ $active }) => ($active ? `${colors.purple}30` : "transparent")};
    border: 1px solid ${({ $active }) => ($active ? `${colors.purple}50` : "transparent")};
    border-radius: 6px;
    color: ${({ $active }) => ($active ? "#fff" : colors.textMuted)};
    font-family: inherit;
    font-size: 12px;
    text-align: left;
    cursor: pointer;
    transition: all 0.15s;

    svg { font-size: 16px; color: ${({ $active }) => ($active ? colors.purple : colors.textSubtle)}; flex-shrink: 0; }

    &:hover {
        background: ${colors.bgDark};
        color: #fff;
    }
`;

export const NeuralSync = styled.div`
    margin-top: 8px;
    padding: 10px 12px;
    background: ${colors.bgDark};
    border-radius: 6px;

    .label {
        font-size: 9px;
        letter-spacing: 2px;
        color: ${colors.textSubtle};
        text-transform: uppercase;
        margin-bottom: 6px;
    }
    .bar {
        height: 4px;
        background: ${colors.border};
        border-radius: 2px;
        overflow: hidden;
        margin-bottom: 5px;

        .fill {
            height: 100%;
            width: 80%;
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

/* ── Right content ── */
export const ContentArea = styled.div`
    display: flex;
    flex-direction: column;
    gap: 12px;
`;

export const ContentSection = styled.div`
    background: ${colors.bgCard};
    border: 1px solid ${colors.border};
    border-radius: 8px;
    padding: 20px 24px;
    display: flex;
    flex-direction: column;
    gap: 16px;
`;

export const SectionHeader = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    padding-bottom: 12px;
    border-bottom: 1px solid ${colors.border};

    .info {
        h3 {
            font-size: 16px;
            font-weight: 700;
            color: #fff;
            margin: 0 0 4px;
        }
        p {
            font-size: 11px;
            color: ${colors.textSubtle};
            margin: 0;
        }
    }
`;

export const EditProfileBtn = styled.button`
    padding: 7px 16px;
    background: transparent;
    border: 1px solid ${colors.cyan};
    color: ${colors.cyan};
    font-family: inherit;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 1.5px;
    cursor: pointer;
    border-radius: 4px;
    flex-shrink: 0;
    transition: all 0.15s;

    &:hover { background: ${colors.cyan}; color: #000; }
`;

export const AccountGrid = styled.div`
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 20px;
    align-items: start;
`;

export const FieldsCol = styled.div`
    display: flex;
    flex-direction: column;
    gap: 14px;
`;

export const FieldRow = styled.div`
    display: flex;
    flex-direction: column;
    gap: 6px;

    label {
        font-size: 9px;
        letter-spacing: 1.5px;
        color: ${colors.textSubtle};
        text-transform: uppercase;
    }

    input {
        background: ${colors.bgDark};
        border: 1px solid ${colors.border};
        border-radius: 4px;
        color: #fff;
        font-family: inherit;
        font-size: 13px;
        padding: 10px 12px;
        transition: border-color 0.15s;

        &:focus {
            outline: none;
            border-color: ${colors.cyan};
        }
    }
`;

export const AvatarBlock = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;

    img {
        width: 80px;
        height: 80px;
        border-radius: 6px;
        border: 2px solid ${colors.cyan};
        object-fit: cover;
    }

    span {
        font-size: 9px;
        letter-spacing: 1px;
        color: ${colors.textSubtle};
        text-transform: uppercase;
        text-align: center;
    }
`;

/* ── Interface section ── */
export const SwatchRow = styled.div`
    display: flex;
    flex-direction: column;
    gap: 8px;

    .label {
        font-size: 9px;
        letter-spacing: 1.5px;
        color: ${colors.textSubtle};
        text-transform: uppercase;
    }

    .swatches { display: flex; gap: 8px; }
`;

export const Swatch = styled.div<{ $color: string; $active?: boolean }>`
    width: 32px;
    height: 32px;
    border-radius: 6px;
    background: ${({ $color }) => $color};
    cursor: pointer;
    border: 2px solid ${({ $active }) => ($active ? "#fff" : "transparent")};
    transition: border-color 0.15s;

    &:hover { border-color: #ffffff80; }
`;

export const SliderField = styled.div`
    display: flex;
    flex-direction: column;
    gap: 6px;

    .meta {
        display: flex;
        justify-content: space-between;
        font-size: 9px;
        letter-spacing: 1.5px;
        color: ${colors.textSubtle};
        text-transform: uppercase;
    }

    input[type="range"] {
        width: 100%;
        appearance: none;
        -webkit-appearance: none;
        height: 4px;
        border-radius: 2px;
        background: ${colors.border};
        outline: none;
        cursor: pointer;

        &::-webkit-slider-thumb {
            -webkit-appearance: none;
            width: 14px;
            height: 14px;
            border-radius: 50%;
            background: ${colors.cyan};
            cursor: pointer;
        }
    }
`;

export const ToggleRow = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding: 12px 0;
    border-top: 1px solid ${colors.border};

    .info {
        h5 { font-size: 13px; color: #fff; margin: 0 0 3px; }
        span { font-size: 11px; color: ${colors.textSubtle}; }
    }
`;

export const Toggle = styled.input.attrs({ type: "checkbox" })`
    appearance: none;
    -webkit-appearance: none;
    width: 40px;
    height: 22px;
    background: ${colors.border};
    border-radius: 11px;
    position: relative;
    cursor: pointer;
    flex-shrink: 0;
    transition: background 0.2s;

    &::after {
        content: '';
        position: absolute;
        top: 3px;
        left: 3px;
        width: 16px;
        height: 16px;
        border-radius: 50%;
        background: #fff;
        transition: left 0.2s;
    }

    &:checked {
        background: ${colors.cyan};
        &::after { left: 21px; }
    }
`;

/* ── Danger zone ── */
export const DangerZone = styled.div`
    background: ${colors.bgCard};
    border: 1px solid #FF3B3B40;
    border-radius: 8px;
    padding: 16px 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;

    .info {
        display: flex;
        align-items: flex-start;
        gap: 10px;

        svg { color: #FF3B3B; font-size: 20px; flex-shrink: 0; margin-top: 2px; }

        h4 { font-size: 13px; color: #FF3B3B; margin: 0 0 4px; letter-spacing: 1px; }
        p  { font-size: 11px; color: ${colors.textSubtle}; margin: 0; line-height: 1.4; }
    }

    button {
        padding: 8px 16px;
        background: transparent;
        border: 1px solid #FF3B3B;
        color: #FF3B3B;
        font-family: inherit;
        font-size: 10px;
        font-weight: 700;
        letter-spacing: 1.5px;
        cursor: pointer;
        border-radius: 4px;
        flex-shrink: 0;
        transition: all 0.15s;
        white-space: nowrap;

        &:hover { background: #FF3B3B20; }
    }
`;
