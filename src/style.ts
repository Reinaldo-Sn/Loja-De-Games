import { createGlobalStyle } from "styled-components";

export const colors = {
    cyan:         "#00DBE9",
    purple:       "#7701D0",
    bgDark:       "#0B0E14",
    bgCard:       "#122131",
    border:       "#ffffff10",
    textMuted:    "#ffffff60",
    textSubtle:   "#ffffff40",
    accentOrange: "#FF6B35",
    accentYellow: "#F7B731",
} as const;

export const GlobalStyle = createGlobalStyle`
    * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
        text-decoration: none;
        font-family: "JetBrains Mono", monospace;
    }

    body, html {
        background-color: #0B0E14;
        color: #FFFFFF;
        min-height: 100vh;
    }

    /* Scrollbar customizada para estética Cyberpunk */
    ::-webkit-scrollbar {
        width: 8px;
    }
    ::-webkit-scrollbar-track {
        background: #0B0E14;
    }
    ::-webkit-scrollbar-thumb {
        background: #122131;
        border-radius: 4px;
    }
    ::-webkit-scrollbar-thumb:hover {
        background: #00DBE9;
    }
`