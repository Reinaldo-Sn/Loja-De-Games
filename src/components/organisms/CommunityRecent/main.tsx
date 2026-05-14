import { useState } from "react";
import { colors } from "../../../style";
import {
    Wrapper, PageHeader, FilterRow, FilterTab,
    Timeline, TimelineEntry, Dot, ItemCard,
    ItemThumbnail, ItemBody, CategoryTag, ItemTitle, ItemDesc,
    ItemMeta, TimeStamp, ActionBtn,
} from "./style";

type Category = "games" | "friends" | "achievements";
type Filter = "all" | Category;

type FeedEntry = {
    id: number;
    category: Category;
    tag: string;
    tagColor: string;
    title: string;
    description: string;
    time: string;
    thumbnail: string;
    action?: string;
};

const FEED: FeedEntry[] = [
    {
        id: 1, category: "games",
        tag: "GAME SESSION", tagColor: colors.cyan,
        title: "Cyber Odyssey: 2099",
        description: "Logged 4.5 hours • Sector 7 Exploration completed.",
        time: "2 HOURS AGO",
        thumbnail: "https://shared.fastly.steamstatic.com/store_images/steam/apps/1091500/header.jpg",
        action: "RESUME LINK",
    },
    {
        id: 2, category: "achievements",
        tag: "ACHIEVEMENT UNLOCKED", tagColor: colors.purple,
        title: "Deep Sea Navigator",
        description: "Discovered all hidden trenches in Subnautica: Void.",
        time: "5 HOURS AGO",
        thumbnail: "https://shared.fastly.steamstatic.com/store_images/steam/apps/2778580/header.jpg",
    },
    {
        id: 3, category: "friends",
        tag: "FRIEND UPDATE", tagColor: colors.accentOrange,
        title: "Xenon_Striker joined a party",
        description: "Currently playing: Star-Field Raiders",
        time: "8 HOURS AGO",
        thumbnail: "https://api.dicebear.com/7.x/avataaars/svg?seed=Xenon",
        action: "JOIN SQUAD",
    },
    {
        id: 4, category: "games",
        tag: "GAME SESSION", tagColor: colors.cyan,
        title: "Nebula Frontiers",
        description: "Logged 1.2 hours • New star system charted.",
        time: "YESTERDAY",
        thumbnail: "https://shared.fastly.steamstatic.com/store_images/steam/apps/1030300/header.jpg",
        action: "RESUME LINK",
    },
];

const FILTERS: { key: Filter; label: string }[] = [
    { key: "all",          label: "ALL"          },
    { key: "games",        label: "Games"        },
    { key: "friends",      label: "Friends"      },
    { key: "achievements", label: "Achievements" },
];

export const CommunityRecent = () => {
    const [filter, setFilter] = useState<Filter>("all");

    const filtered = FEED.filter(e => filter === "all" || e.category === filter);

    return (
        <Wrapper>
            <PageHeader>
                <h2>NEURAL FEED</h2>
                <p>Chronological log of your recent metaverse interactions and achievements.</p>
            </PageHeader>

            <FilterRow>
                {FILTERS.map(f => (
                    <FilterTab key={f.key} $active={filter === f.key} onClick={() => setFilter(f.key)}>
                        {f.label}
                    </FilterTab>
                ))}
            </FilterRow>

            <Timeline>
                {filtered.map(entry => (
                    <TimelineEntry key={entry.id}>
                        <Dot $color={entry.tagColor} />
                        <ItemCard>
                            <ItemThumbnail src={entry.thumbnail} alt={entry.title} />
                            <ItemBody>
                                <CategoryTag $color={entry.tagColor}>{entry.tag}</CategoryTag>
                                <ItemTitle>{entry.title}</ItemTitle>
                                <ItemDesc>{entry.description}</ItemDesc>
                            </ItemBody>
                            <ItemMeta>
                                <TimeStamp>{entry.time}</TimeStamp>
                                {entry.action && <ActionBtn>{entry.action}</ActionBtn>}
                            </ItemMeta>
                        </ItemCard>
                    </TimelineEntry>
                ))}
            </Timeline>
        </Wrapper>
    );
};
