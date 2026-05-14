import phantomBlade from "../assets/phantomBlade.jpg";
import wukong from "../assets/wukong.png";
import poe2 from "../assets/poe2.jpg";

export type Game = {
    id: number;
    title: string;
    image: string;
    price: number;
    originalPrice?: number;
    badge?: "new" | "sale" | "featured" | "coming-soon";
    genre: string;
    description?: string;
    developer?: string;
    releaseDate?: string;
};

export const games: Game[] = [
    {
        id: 1,
        title: "Phantom Blade Zero",
        image: phantomBlade,
        price: 249.90,
        badge: "new",
        genre: "Ação / RPG",
        developer: "S-GAME"
    },
    {
        id: 2,
        title: "Black Myth: Wukong",
        image: wukong,
        price: 199.90,
        originalPrice: 229.90,
        badge: "sale",
        genre: "Ação",
        developer: "Game Science"
    },
    {
        id: 3,
        title: "Path of Exile 2",
        image: poe2,
        price: 0,
        badge: "coming-soon",
        genre: "RPG / Hack 'n Slash",
        developer: "Grinding Gear Games"
    },
    {
        id: 4,
        title: "Cyberpunk 2077",
        image: "https://shared.fastly.steamstatic.com/store_images/steam/apps/1091500/header.jpg", // Fallback for variety
        price: 99.50,
        originalPrice: 199.00,
        badge: "sale",
        genre: "RPG / Open World",
        developer: "CD PROJEKT RED"
    },
    {
        id: 5,
        title: "Elden Ring: Shadow of the Erdtree",
        image: "https://shared.fastly.steamstatic.com/store_images/steam/apps/2778580/header.jpg",
        price: 154.90,
        badge: "featured",
        genre: "RPG / Soullike",
        developer: "FromSoftware"
    },
    {
        id: 6,
        title: "Ghost of Yotei",
        image: phantomBlade, // Reusing for mock
        price: 349.90,
        badge: "coming-soon",
        genre: "Ação / Aventura",
        developer: "Sucker Punch"
    },
    {
        id: 7,
        title: "Hollow Knight: Silksong",
        image: "https://shared.fastly.steamstatic.com/store_images/steam/apps/1030300/header.jpg",
        price: 0,
        badge: "coming-soon",
        genre: "Metroidvania",
        developer: "Team Cherry"
    },
    {
        id: 8,
        title: "Doom: The Dark Ages",
        image: "https://shared.fastly.steamstatic.com/store_images/steam/apps/2790900/header.jpg",
        price: 299.00,
        badge: "new",
        genre: "FPS",
    }
];

export type UserGame = Game & {
    playTimeHours: number;
    lastPlayed?: string;     // ISO date string
    installed: boolean;
};

export const userGames: UserGame[] = [
    {
        ...games[0],
        playTimeHours: 42,
        lastPlayed: "2026-05-10T14:30:00Z",
        installed: true
    },
    {
        ...games[1],
        playTimeHours: 128,
        lastPlayed: "2026-05-13T10:00:00Z",
        installed: true
    },
    {
        ...games[3],
        playTimeHours: 250,
        lastPlayed: "2026-04-20T18:00:00Z",
        installed: false
    },
    {
        ...games[4],
        playTimeHours: 15,
        lastPlayed: "2026-05-01T22:00:00Z",
        installed: true
    }
];
