import { GiBroadsword, GiSkullCrossedBones } from "react-icons/gi";
import {
    MdOutlineGamepad,
    MdOutlineCastle,
    MdDirectionsBoat,
    MdOutlineRocketLaunch,
    MdOutlinePeopleOutline,
    MdGridView,
    MdOutlineExplore
} from "react-icons/md";
import { GenreCard, GenreContainer, GenreGrid } from "./style";

const GENRES = [
    { label: "RPG", icon: <GiBroadsword /> },
    { label: "FPS", icon: <MdOutlineGamepad /> },
    { label: "Strategy", icon: <MdOutlineCastle /> },
    { label: "Soulslike", icon: <GiSkullCrossedBones /> },
    { label: "Adventure", icon: <MdDirectionsBoat /> },
    { label: "Indie", icon: <MdOutlineRocketLaunch /> },
    { label: "Co-op", icon: <MdOutlinePeopleOutline /> },
    { label: "All", icon: <MdGridView /> },
];

export const GenreExplorer = () => (
    <GenreContainer>
        <div className="header-row">
            <MdOutlineExplore />
            <h3>Explore by Genre</h3>
        </div>
        <GenreGrid>
            {GENRES.map((genre) => (
                <GenreCard key={genre.label}>
                    {genre.icon}
                    <span>{genre.label}</span>
                </GenreCard>
            ))}
        </GenreGrid>
    </GenreContainer>
);
