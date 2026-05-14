import { Hero } from "../../organisms/Hero/main";
import { GenreExplorer } from "../../organisms/GenreExplorer/main";
import { StoreCard } from "../../molecules/StoreCard/main";
import { games } from "../../../data/games";
import { StoreTemplate } from "../../templates/StoreTemplate/main";
import styled from "styled-components";
import { MdTrendingUp } from "react-icons/md";

const TrendingSection = styled.section`
    padding: 48px 40px;

    .header-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 24px;

        h3 {
            display: flex;
            align-items: center;
            gap: 12px;
            color: #fff;
            font-size: 20px;
            
            svg { color: #00DBE9; }
        }

        a {
            color: #ffffff40;
            font-size: 11px;
            text-transform: uppercase;
            letter-spacing: 1px;
            &:hover { color: #00DBE9; }
        }
    }
`;

const TrendingGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
    gap: 24px;
`;

const Store = () => {
    const trendingGames = games.filter(g => g.badge === "sale" || g.badge === "new").slice(0, 3);

    return (
        <StoreTemplate 
            hero={<Hero />}
            sections={
                <>
                    <GenreExplorer />
                    <TrendingSection>
                        <div className="header-row">
                            <h3><MdTrendingUp /> Trending Now</h3>
                            <a href="/categories">View All</a>
                        </div>
                        <TrendingGrid>
                            {trendingGames.map(game => (
                                <StoreCard key={game.id} {...game} />
                            ))}
                        </TrendingGrid>
                    </TrendingSection>
                </>
            }
        />
    )
}

export default Store;