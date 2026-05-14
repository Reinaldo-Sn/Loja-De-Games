import { GameListContainer, GameItem, Section, SectionHeader } from "./style";

const COLORS = [
    "#00DBE9", "#7701D0", "#FF6B35", "#4ECCA3",
    "#F7B731", "#A29BFE", "#FD79A8", "#55EFC4",
    "#E17055", "#74B9FF", "#FDCB6E", "#6C5CE7",
];

type GameEntry = { id: number; title: string };

type LibraryGameListProps = {
    favorites: GameEntry[];
    allGames: GameEntry[];
    selectedId: number;
    onSelect: (id: number) => void;
};

export const LibraryGameList = ({ favorites, allGames, selectedId, onSelect }: LibraryGameListProps) => (
    <GameListContainer>
        <Section>
            <SectionHeader>
                FAVORITES <span>{favorites.length}</span>
            </SectionHeader>
            {favorites.map((game, i) => (
                <GameItem
                    key={game.id}
                    $active={selectedId === game.id}
                    $color={COLORS[i % COLORS.length]}
                    onClick={() => onSelect(game.id)}
                >
                    <span className="dot" />
                    <span>{game.title}</span>
                </GameItem>
            ))}
        </Section>

        <Section>
            <SectionHeader>
                ALL GAMES <span>{allGames.length}</span>
            </SectionHeader>
            {allGames.map((game, i) => (
                <GameItem
                    key={game.id}
                    $active={selectedId === game.id}
                    $color={COLORS[(favorites.length + i) % COLORS.length]}
                    onClick={() => onSelect(game.id)}
                >
                    <span className="dot" />
                    <span>{game.title}</span>
                </GameItem>
            ))}
        </Section>
    </GameListContainer>
);
