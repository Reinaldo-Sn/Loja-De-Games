import styled from "styled-components";

export const SectionHeaderContainer = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;

    h2 {
        font-size: 22px;
        color: #fff;
        position: relative;

        &::after {
            content: "";
            position: absolute;
            left: 0;
            bottom: -6px;
            width: 40px;
            height: 2px;
            background: linear-gradient(90deg, #00DBE9, #7701D0);
        }
    }
`;
