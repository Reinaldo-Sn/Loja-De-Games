import { MdRadio, MdOutlinePlayCircle } from "react-icons/md";
import {
    Wrapper, HeroBanner, HeroImg, HeroOverlay, LiveBadge, HeroTitle, HeroDesc, HeroBtn,
    ContentGrid, BroadcastsSection, SectionRow, StreamGrid, StreamCard,
    StreamThumb, LiveTag, StreamInfo, StreamerRow, StreamDesc, WatchBtn,
    RightPanel, PanelCard, PanelHeader, FriendEntry, TournamentCard, NeuralLoad,
} from "./style";

const STREAMS = [
    {
        id: 1, name: "NEON_DRIFTER", game: "Playing Starfield Vanguard",
        desc: "Speedrun to the Core! Daily grind for the leaderboards.",
        thumbnail: "https://shared.fastly.steamstatic.com/store_images/steam/apps/1091500/header.jpg",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=NeonDrifter",
        live: false,
    },
    {
        id: 2, name: "ZERO_PROTOCOL", game: "Playing Cyber Siege",
        desc: "Rank 1 Global pushing the limits. New patch analysis and high-level plays.",
        thumbnail: "https://shared.fastly.steamstatic.com/store_images/steam/apps/2778580/header.jpg",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ZeroProtocol",
        live: true,
    },
];

const ONLINE_FRIENDS = [
    { id: 1, name: "Valkyrie_01",  seed: "Valkyrie",  status: "In Game: Mech Wars",   join: true  },
    { id: 2, name: "Ghost_System", seed: "Ghost",      status: "In Game: Void Runner",  join: true  },
    { id: 3, name: "Cyber_Punk",   seed: "CyberPunk",  status: "Last online: 2h ago",   join: false },
];

export const CommunityActive = () => (
    <Wrapper>
        <HeroBanner>
            <HeroImg
                src="https://shared.fastly.steamstatic.com/store_images/steam/apps/2790900/header.jpg"
                alt="Active Operations"
            />
            <HeroOverlay>
                <LiveBadge>LIVE: INTERSTELLAR CUP</LiveBadge>
                <HeroTitle>ACTIVE OPERATIONS</HeroTitle>
                <HeroDesc>Multiple sectors engaged. Join live events or monitor fleet progress across the nexus.</HeroDesc>
                <HeroBtn><MdOutlinePlayCircle /> JOIN MAIN EVENT</HeroBtn>
            </HeroOverlay>
        </HeroBanner>

        <ContentGrid>
            <BroadcastsSection>
                <SectionRow>
                    <h3><MdRadio /> COMMUNITY BROADCASTS</h3>
                    <span>VIEW ALL</span>
                </SectionRow>
                <StreamGrid>
                    {STREAMS.map(s => (
                        <StreamCard key={s.id}>
                            <StreamThumb>
                                <img src={s.thumbnail} alt={s.name} />
                                {s.live && <LiveTag>LIVE</LiveTag>}
                            </StreamThumb>
                            <StreamInfo>
                                <StreamerRow>
                                    <img src={s.avatar} alt={s.name} />
                                    <div>
                                        <div className="name">{s.name}</div>
                                        <div className="game">{s.game}</div>
                                    </div>
                                </StreamerRow>
                                <StreamDesc>{s.desc}</StreamDesc>
                                <WatchBtn><MdOutlinePlayCircle /> WATCH STREAM</WatchBtn>
                            </StreamInfo>
                        </StreamCard>
                    ))}
                </StreamGrid>
            </BroadcastsSection>

            <RightPanel>
                <PanelCard>
                    <PanelHeader>
                        <h4>FRIENDS ONLINE</h4>
                        <span>24 ACTIVE</span>
                    </PanelHeader>
                    {ONLINE_FRIENDS.map(f => (
                        <FriendEntry key={f.id}>
                            <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${f.seed}`} alt={f.name} />
                            <div className="info">
                                <div className="name">{f.name}</div>
                                <div className="status">{f.status}</div>
                            </div>
                            {f.join && <button>JOIN</button>}
                        </FriendEntry>
                    ))}
                </PanelCard>

                <PanelCard>
                    <PanelHeader><h4>TOURNAMENTS</h4></PanelHeader>
                    <TournamentCard>
                        <span className="starting">STARTING IN 15M</span>
                        <span className="title">Deep Space Duel #42</span>
                        <span className="prize">Prize Pool: 50,000 Credits</span>
                        <button>REGISTER NOW</button>
                    </TournamentCard>
                </PanelCard>

                <NeuralLoad>
                    <span className="label">NEURAL LOAD</span>
                    <div className="bar"><div className="fill" /></div>
                    <span className="status">OPTIMIZED</span>
                </NeuralLoad>
            </RightPanel>
        </ContentGrid>
    </Wrapper>
);
