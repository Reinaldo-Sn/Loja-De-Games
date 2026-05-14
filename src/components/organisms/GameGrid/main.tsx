import { GameGridContainer, GameGridSection } from "./style";
import { SectionHeader } from "../SectionHeader/main";
import { GameCard } from "../../molecules/GameCard/main";

type Game = {
    id: number;
    title: string;
    image: string;
    price: number;
    originalPrice?: number;
    badge?: string;
    genre: string;
};

type GameGridProps = {
    title: string;
    linkTo?: string;
    games: Game[];
};

export const GameGrid = ({ title, linkTo, games }: GameGridProps) => (
    <GameGridSection>
        <SectionHeader title={title} linkTo={linkTo} />
        <GameGridContainer>
            {games.map((game) => (
                <GameCard key={game.id} {...game} />
            ))}
        </GameGridContainer>
    </GameGridSection>
);
