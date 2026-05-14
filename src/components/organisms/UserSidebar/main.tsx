import { MdPeopleOutline, MdHistory, MdOutlinePlayCircle, MdOutlineEmojiEvents, MdSettings } from "react-icons/md";
import { NavItem, NavMenu, ProfileCard, SidebarContainer } from "./style";

type SectionKey = "friends" | "recent" | "active" | "achievements" | "settings";

type UserSidebarProps = {
    activeItem?: SectionKey;
    onSelect?: (item: SectionKey) => void;
};

export const UserSidebar = ({ activeItem = "active", onSelect }: UserSidebarProps) => {
    return (
        <SidebarContainer>
            <ProfileCard>
                <div className="avatar-wrapper">
                    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Avatar" />
                </div>
                <h3>COMMAND</h3>
                <span>SYSTEM ONLINE</span>
            </ProfileCard>

            <NavMenu>
                <NavItem $active={activeItem === "friends"} onClick={() => onSelect?.("friends")}>
                    <MdPeopleOutline /> FRIENDS
                </NavItem>
                <NavItem $active={activeItem === "recent"} onClick={() => onSelect?.("recent")}>
                    <MdHistory /> RECENT
                </NavItem>
                <NavItem $active={activeItem === "active"} onClick={() => onSelect?.("active")}>
                    <MdOutlinePlayCircle /> ACTIVE
                </NavItem>
                <NavItem $active={activeItem === "achievements"} onClick={() => onSelect?.("achievements")}>
                    <MdOutlineEmojiEvents /> ACHIEVEMENTS
                </NavItem>
                <NavItem $active={activeItem === "settings"} onClick={() => onSelect?.("settings")}>
                    <MdSettings /> SETTINGS
                </NavItem>
            </NavMenu>
        </SidebarContainer>
    );
};
