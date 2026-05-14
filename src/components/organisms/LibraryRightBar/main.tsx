import { MdOutlineEmojiEvents, MdFlashOn } from "react-icons/md";
import {
    RightBarContainer, SectionCard, SectionTitle,
    FriendItem, StatusBadge, AvatarRow, AvatarCircle,
    ViewBtn, AchievementItem, AchievementIcon,
} from "./style";

const FRIENDS = [
    {
        id: 1, name: "CyberRunner_99", status: "online" as const,
        playInfo: "Played 14.2h recently",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=CyberRunner",
    },
    {
        id: 2, name: "NeonDiver", status: "offline" as const,
        playInfo: "Played 2.5h recently",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=NeonDiver",
    },
    {
        id: 3, name: "Glitch_Protocol", status: "offline" as const,
        playInfo: "Played 266h total",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Glitch",
    },
];

const MORE_AVATARS = [
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Alpha",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Beta",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Gamma",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Delta",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Epsilon",
];

const ACHIEVEMENTS = [
    {
        id: 1, icon: "trophy" as const,
        title: "Ghost of the Machine",
        description: "Complete Level 12 without being detected by scanners.",
    },
    {
        id: 2, icon: "bolt" as const,
        title: "Overclocked",
        description: "Reach 300% CPU clock speed during a hacking sequence.",
    },
];

export const LibraryRightBar = () => (
    <RightBarContainer>
        <SectionCard>
            <SectionTitle>
                FRIENDS WHO PLAY
                <span>14 TOTAL</span>
            </SectionTitle>

            {FRIENDS.map(friend => (
                <FriendItem key={friend.id}>
                    <img src={friend.avatar} alt={friend.name} />
                    <div className="info">
                        <h5>{friend.name}</h5>
                        <span>{friend.playInfo}</span>
                    </div>
                    <StatusBadge $online={friend.status === "online"}>
                        {friend.status === "online" ? "ONLINE" : "OFFLINE"}
                    </StatusBadge>
                </FriendItem>
            ))}

            <AvatarRow>
                {MORE_AVATARS.map((url, i) => (
                    <AvatarCircle key={i} src={url} alt={`friend ${i + 4}`} />
                ))}
                <div className="more">+8</div>
            </AvatarRow>

            <ViewBtn>VIEW FRIEND ACTIVITY</ViewBtn>
        </SectionCard>

        <SectionCard>
            <SectionTitle>RECENT ACHIEVEMENTS</SectionTitle>

            {ACHIEVEMENTS.map(ach => (
                <AchievementItem key={ach.id}>
                    <AchievementIcon $variant={ach.icon}>
                        {ach.icon === "trophy" ? <MdOutlineEmojiEvents /> : <MdFlashOn />}
                    </AchievementIcon>
                    <div className="info">
                        <h5>{ach.title}</h5>
                        <span>{ach.description}</span>
                    </div>
                </AchievementItem>
            ))}

            <ViewBtn>VIEW ALL ACHIEVEMENTS</ViewBtn>
        </SectionCard>
    </RightBarContainer>
);
