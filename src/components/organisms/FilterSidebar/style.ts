import styled from "styled-components";

export const FilterSidebarContainer = styled.aside`
    width: 180px;
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
    gap: 28px;
`;

export const FilterSidebarTitle = styled.h3`
    font-size: 20px;
    font-weight: bold;
    color: #00DBE9;
    line-height: 1.25;
`;

export const FilterGroup = styled.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
`;

export const FilterGroupTitle = styled.h4`
    color: #fff;
    font-size: 11px;
    font-weight: bold;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    padding-bottom: 8px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
`;

export const FilterCheckItem = styled.div`
    display: flex;
    align-items: center;
    gap: 10px;

    input[type="checkbox"] {
        appearance: none;
        -webkit-appearance: none;
        width: 16px;
        height: 16px;
        border: 1px solid rgba(255, 255, 255, 0.25);
        border-radius: 2px;
        background: transparent;
        cursor: pointer;
        flex-shrink: 0;
        position: relative;
        transition: border-color 0.15s, background 0.15s;

        &:checked {
            background: #00DBE9;
            border-color: #00DBE9;

            &::after {
                content: '';
                position: absolute;
                left: 4px;
                top: 1px;
                width: 5px;
                height: 9px;
                border: 2px solid #0B0E14;
                border-left: none;
                border-top: none;
                transform: rotate(45deg);
            }
        }
    }

    label {
        font-size: 13px;
        color: rgba(255, 255, 255, 0.6);
        cursor: pointer;
        transition: color 0.15s;

        &:hover {
            color: #fff;
        }
    }
`;

export const ApplyButton = styled.button`
    background: #00DBE9;
    color: #0B0E14;
    border: none;
    padding: 12px;
    font-family: inherit;
    font-size: 11px;
    font-weight: bold;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    cursor: pointer;
    border-radius: 2px;
    transition: background 0.15s;

    &:hover {
        background: #00bfcc;
    }
`;
