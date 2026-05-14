import { useParams } from "react-router-dom";
import { games } from "../../../data/games";
import { GameDetailTemplate } from "../../templates/GameDetailTemplate/main";
import { 
    HeroSection, 
    MediaGallery, 
    InfoSection, 
    PurchaseCard 
} from "../../templates/GameDetailTemplate/style";
import { Button } from "../../atoms/Button/main";
import { MdPlayArrow, MdOutlineShoppingCart } from "react-icons/md";
import styled from "styled-components";

const SimilarCard = styled.div`
    display: flex;
    gap: 16px;
    padding: 12px;
    background: #122131;
    border: 1px solid #ffffff05;
    border-radius: 4px;
    transition: all 0.2s;
    cursor: pointer;

    &:hover { background: #1a2c3e; border-color: #00DBE920; }

    img { width: 80px; aspect-ratio: 16/9; object-fit: cover; border-radius: 2px; }
    
    .info {
        display: flex;
        flex-direction: column;
        justify-content: center;
        h4 { color: #fff; font-size: 14px; margin: 0 0 4px 0; }
        span { color: #ffffff40; font-size: 12px; }
    }
`;

const SpecsGrid = styled.div`
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 40px;
    padding: 32px;
    background: #12213140;
    border-radius: 8px;
    border: 1px solid #ffffff05;

    .spec-column {
        h4 { color: #00DBE9; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 24px; }
        .item {
            margin-bottom: 16px;
            .label { color: #ffffff40; font-size: 12px; display: block; margin-bottom: 4px; }
            .value { color: #fff; font-size: 13px; }
        }
    }
`;

const GameDetail = () => {
    const { id } = useParams();
    const game = games.find(g => g.id === Number(id)) || games[0];

    return (
        <GameDetailTemplate
            hero={
                <HeroSection $image={game.image}>
                    <div className="content">
                        <div className="tags">
                            <span>ACTION</span>
                            <span>SCI-FI</span>
                            <span>MULTIPLAYER</span>
                        </div>
                        <h1>{game.title}</h1>
                        <p>
                            Infiltrate the mega-corporations of Sector 7 in this high-stakes, tactical espionage thriller. Your cybernetics are your weapons. Survive the neon-drenched underworld and rewrite the code of the future.
                        </p>
                        <Button variant="text" label="Watch Trailer" icon={<MdPlayArrow />} />
                    </div>
                </HeroSection>
            }
            media={
                <MediaGallery>
                    <div className="main-view">
                        <img src={game.image} alt={game.title} />
                        <MdPlayArrow className="play-btn" />
                    </div>
                    <div className="thumbnails">
                        <img src={game.image} className="active" alt="thumb1" />
                        <img src="https://images.unsplash.com/photo-1614732414444-096e5f1122d5?auto=format&fit=crop&q=80&w=400" alt="thumb2" />
                        <img src="https://images.unsplash.com/photo-1614728263952-84ea256f9679?auto=format&fit=crop&q=80&w=400" alt="thumb3" />
                        <img src="https://images.unsplash.com/photo-1614728263952-84ea256f9679?auto=format&fit=crop&q=80&w=400" alt="thumb4" />
                    </div>
                </MediaGallery>
            }
            about={
                <InfoSection>
                    <h2>About this game</h2>
                    <div className="text-content">
                        Welcome to 2142. The mega-corporations have claimed the sky, leaving the dregs of humanity to fight over the scraps in the neon-drenched slums below. You are an Ascendant—an elite operative equipped with banned military-grade cybernetics, tasked with dismantling the system from within.
                        <ul>
                            <li><strong>Next-Gen Fidelity:</strong> Experience a stunning, ray-traced cyberpunk world built on the latest engine technology.</li>
                            <li><strong>Adaptive AI:</strong> Enemies learn your tactics. Relying on the same approach will get you killed.</li>
                            <li><strong>Seamless Co-op:</strong> Team up with up to three friends to execute synchronized heists on corporate strongholds.</li>
                        </ul>
                    </div>
                </InfoSection>
            }
            specs={
                <InfoSection>
                    <h2>System Requirements</h2>
                    <SpecsGrid>
                        <div className="spec-column">
                            <h4>Minimum</h4>
                            <div className="item"><span className="label">OS</span><span className="value">Windows 10 64-bit</span></div>
                            <div className="item"><span className="label">Processor</span><span className="value">Intel Core i5-8400 / AMD Ryzen 5 1600</span></div>
                            <div className="item"><span className="label">Memory</span><span className="value">12 GB RAM</span></div>
                            <div className="item"><span className="label">Graphics</span><span className="value">NVIDIA GTX 1060 6GB / AMD RX 580 8GB</span></div>
                        </div>
                        <div className="spec-column">
                            <h4>Recommended</h4>
                            <div className="item"><span className="label">OS</span><span className="value">Windows 11 64-bit</span></div>
                            <div className="item"><span className="label">Processor</span><span className="value">Intel Core i7-12700K / AMD Ryzen 7 5800X3D</span></div>
                            <div className="item"><span className="label">Memory</span><span className="value">32 GB RAM</span></div>
                            <div className="item"><span className="label">Graphics</span><span className="value">NVIDIA RTX 4070 / AMD RX 7900 XT</span></div>
                        </div>
                    </SpecsGrid>
                </InfoSection>
            }
            purchase={
                <PurchaseCard>
                    <div className="price-row">
                        <span className="price">R$ {game.price.toFixed(2)}</span>
                        {game.originalPrice && <span className="discount">-{Math.round(((game.originalPrice - game.price) / game.originalPrice) * 100)}%</span>}
                    </div>
                    <button>
                        <MdOutlineShoppingCart /> BUY NOW
                    </button>
                    <span className="wishlist">+ Add to Wishlist</span>
                    <div className="meta-list">
                        <div className="item"><span className="label">Developer</span><span className="value">{game.developer || "Aether Interactive"}</span></div>
                        <div className="item"><span className="label">Publisher</span><span className="value">Aether Interactive</span></div>
                        <div className="item"><span className="label">Release Date</span><span className="value">Oct 24, 2024</span></div>
                    </div>
                </PurchaseCard>
            }
            similar={
                <InfoSection>
                    <h2>Similar Titles</h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {games.slice(0, 3).map(g => (
                            <SimilarCard key={g.id}>
                                <img src={g.image} alt={g.title} />
                                <div className="info">
                                    <h4>{g.title}</h4>
                                    <span>R$ {g.price.toFixed(2)}</span>
                                </div>
                            </SimilarCard>
                        ))}
                    </div>
                </InfoSection>
            }
        />
    );
};

export default GameDetail;
