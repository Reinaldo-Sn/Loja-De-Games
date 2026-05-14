import { useState } from "react";
import { LibraryTemplate } from "../../templates/LibraryTemplate/main";
import { LibraryGameList } from "../../organisms/LibraryGameList/main";
import { LibraryDetail } from "../../organisms/LibraryDetail/main";
import { LibraryRightBar } from "../../organisms/LibraryRightBar/main";
import type { GameUpdate } from "../../organisms/LibraryDetail/main";
import phantomBlade from "../../../assets/phantomBlade.jpg";
import wukong from "../../../assets/wukong.png";

type LibraryGame = {
    id: number;
    title: string;
    banner: string;
    lastSession: string;
    timePlayed: string;
    achievements: { current: number; total: number };
    installed: boolean;
    updates: GameUpdate[];
};

const FAVORITES: LibraryGame[] = [
    {
        id: 1,
        title: "Cyber Odyssey: 2099",
        banner: "https://shared.fastly.steamstatic.com/store_images/steam/apps/1091500/header.jpg",
        lastSession: "Today",
        timePlayed: "1,340.4 Hours",
        achievements: { current: 42, total: 54 },
        installed: true,
        updates: [
            {
                date: "OCT 24",
                title: "Expansion: Neural Overload Part II",
                description: "The journey into the deep web continues with six new story missions, localized neural networks, and revamped netrunning mechanics. Dive into the abyss of the Aether...",
                image: "https://shared.fastly.steamstatic.com/store_images/steam/apps/1091500/header.jpg",
                minor: "View update details for October 12th stability hotfix",
            },
        ],
    },
    {
        id: 2,
        title: "Starbound Protocol",
        banner: wukong,
        lastSession: "Yesterday",
        timePlayed: "412.8 Hours",
        achievements: { current: 28, total: 40 },
        installed: true,
        updates: [],
    },
    {
        id: 3,
        title: "Void Runner",
        banner: phantomBlade,
        lastSession: "3 days ago",
        timePlayed: "89.5 Hours",
        achievements: { current: 15, total: 30 },
        installed: false,
        updates: [],
    },
    {
        id: 4,
        title: "Neural Link",
        banner: "https://shared.fastly.steamstatic.com/store_images/steam/apps/2778580/header.jpg",
        lastSession: "1 week ago",
        timePlayed: "220.0 Hours",
        achievements: { current: 8, total: 50 },
        installed: true,
        updates: [],
    },
];

const ALL_GAMES: LibraryGame[] = [
    { id: 10, title: "Aegis Defenders",    banner: phantomBlade, lastSession: "2 weeks ago",  timePlayed: "34.2 Hours",  achievements: { current: 5,  total: 20 }, installed: false, updates: [] },
    { id: 11, title: "Binary Domain",      banner: wukong,        lastSession: "1 month ago",  timePlayed: "67.0 Hours",  achievements: { current: 12, total: 25 }, installed: true,  updates: [] },
    { id: 12, title: "Cryptic Souls",      banner: "https://shared.fastly.steamstatic.com/store_images/steam/apps/1091500/header.jpg", lastSession: "3 months ago", timePlayed: "198.3 Hours", achievements: { current: 33, total: 45 }, installed: false, updates: [] },
    { id: 13, title: "Data Breach",        banner: phantomBlade, lastSession: "Yesterday",     timePlayed: "11.5 Hours",  achievements: { current: 2,  total: 18 }, installed: true,  updates: [] },
    { id: 14, title: "Echo Chamber",       banner: wukong,        lastSession: "4 days ago",   timePlayed: "445.7 Hours", achievements: { current: 40, total: 42 }, installed: true,  updates: [] },
    { id: 15, title: "Fractured Reality",  banner: "https://shared.fastly.steamstatic.com/store_images/steam/apps/2778580/header.jpg", lastSession: "6 months ago", timePlayed: "8.9 Hours",   achievements: { current: 0,  total: 30 }, installed: false, updates: [] },
    { id: 16, title: "Ghost Protocol",     banner: phantomBlade, lastSession: "Today",         timePlayed: "78.4 Hours",  achievements: { current: 18, total: 22 }, installed: true,  updates: [] },
    { id: 17, title: "Hyperion Drive",     banner: wukong,        lastSession: "2 days ago",   timePlayed: "156.2 Hours", achievements: { current: 25, total: 35 }, installed: true,  updates: [] },
    { id: 18, title: "Infrared Network",   banner: "https://shared.fastly.steamstatic.com/store_images/steam/apps/1091500/header.jpg", lastSession: "3 weeks ago", timePlayed: "52.1 Hours",  achievements: { current: 7,  total: 28 }, installed: false, updates: [] },
    { id: 19, title: "Junction Zero",      banner: phantomBlade, lastSession: "5 days ago",   timePlayed: "320.0 Hours", achievements: { current: 50, total: 60 }, installed: true,  updates: [] },
];

const Library = () => {
    const [selectedId, setSelectedId] = useState(FAVORITES[0].id);
    const [activeTab, setActiveTab] = useState("STORE PAGE");

    const allGames = [...FAVORITES, ...ALL_GAMES];
    const selectedGame = allGames.find(g => g.id === selectedId) ?? FAVORITES[0];

    const handleSelect = (id: number) => {
        setSelectedId(id);
        setActiveTab("STORE PAGE");
    };

    return (
        <LibraryTemplate
            gameList={
                <LibraryGameList
                    favorites={FAVORITES}
                    allGames={ALL_GAMES}
                    selectedId={selectedId}
                    onSelect={handleSelect}
                />
            }
            detail={
                <LibraryDetail
                    {...selectedGame}
                    activeTab={activeTab}
                    onTabChange={setActiveTab}
                />
            }
            rightBar={<LibraryRightBar />}
        />
    );
};

export default Library;
