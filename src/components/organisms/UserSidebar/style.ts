import styled from "styled-components";

export const SidebarContainer = styled.div`
    display: flex;
    flex-direction: column;
    gap: 32px;
`;

export const ProfileCard = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 24px;
    background-color: #122131;
    border: 1px solid #ffffff10;
    border-radius: 8px;
    text-align: center;

    .avatar-wrapper {
        position: relative;
        width: 100px;
        height: 100px;
        margin-bottom: 16px;
        border: 2px solid #00DBE9;
        border-radius: 12px;
        padding: 4px;
        
        img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            border-radius: 8px;
        }
    }

    h3 {
        font-size: 20px;
        color: #fff;
        text-transform: uppercase;
        letter-spacing: 2px;
        margin-bottom: 4px;
    }

    span {
        font-size: 10px;
        color: #00DBE9;
        text-transform: uppercase;
        letter-spacing: 1px;
    }
`;

export const NavMenu = styled.nav`
    display: flex;
    flex-direction: column;
    background-color: #122131;
    border: 1px solid #ffffff10;
    border-radius: 8px;
    overflow: hidden;
`;

export const NavItem = styled.a<{ $active?: boolean }>`
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 16px 24px;
    color: ${({ $active }) => ($active ? "#fff" : "#ffffff60")};
    background-color: ${({ $active }) => ($active ? "#7701D0" : "transparent")};
    font-size: 13px;
    text-transform: uppercase;
    letter-spacing: 1px;
    transition: all 0.2s;
    cursor: pointer;

    svg {
        font-size: 20px;
    }

    &:hover {
        background-color: ${({ $active }) => ($active ? "#7701D0" : "#ffffff05")};
        color: #fff;
    }
`;
