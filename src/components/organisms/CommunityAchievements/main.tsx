import { useState } from "react";
import { MdOutlineEmojiEvents, MdLock, MdAutoAwesome, MdAdd } from "react-icons/md";
import {
    RARITY,
    Wrapper, PageHeader, StatsRow, StatItem,
    MainGrid, LeftCol, FilterRow, RarityTab, SortBtn,
    AchievementList, AchievementRow, AchIcon, AchInfo, AchMeta,
    RarityLabel, UnlockDate, ProgressMini,
    RightCol, PanelCard, PanelLabel, PursuitHeader, PursuitProgress, ResumeBtn,
    RivalRow, GameLabel, CompareBar, ChallengeBtn,
    ShowcaseLabel, ShowcaseGrid, ShowcaseItem,
} from "./style";

type RarityKey = keyof typeof RARITY;

type Achievement = {
    id: number;
    title: string;
    description: string;
    rarity: RarityKey;
    unlocked: boolean;
    unlockDate?: string;
    progress?: number;
};

const ACHIEVEMENTS: Achievement[] = [
    { id: 1, title: "NEURAL OVERLOAD",   description: "Complete any Level 99 sector without taking neural damage.",            rarity: "mythic", unlocked: true,  unlockDate: "14 Oct 2024" },
    { id: 2, title: "SILICON ARCHITECT", description: "Assemble 500 tier-3 hardware components in the workshop.",              rarity: "epic",   unlocked: false, progress: 88 },
    { id: 3, title: "FIRST BREACH",      description: "Successfully enter the AETHER NEXUS for the first time.",              rarity: "common", unlocked: true,  unlockDate: "02 Oct 2024" },
    { id: 4, title: "COSMIC VOYAGER",    description: "Visit every solar system in the known galaxy (1,200 total).",          rarity: "locked", unlocked: false, progress: 12 },
    { id: 5, title: "GHOST PROTOCOL",    description: "Complete 10 missions without triggering a single alert.",               rarity: "rare",   unlocked: true,  unlockDate: "28 Sep 2024" },
    { id: 6, title: "DEEP WEB DIVER",    description: "Access all restricted servers across the network.",                    rarity: "epic",   unlocked: false, progress: 60 },
];

type Filter = "all" | "common" | "rare" | "mythic";

const FILTER_TABS: { key: Filter; label: string; rarity: RarityKey; count: number }[] = [
    { key: "common", label: "COMMON",  rarity: "common", count: 5248 },
    { key: "rare",   label: "RARE",    rarity: "rare",   count: 1192 },
    { key: "mythic", label: "MYTHIC",  rarity: "mythic", count: 479  },
];

export const CommunityAchievements = () => {
    const [filter, setFilter] = useState<Filter>("all");

    const filtered = ACHIEVEMENTS.filter(a =>
        filter === "all" ? true : a.rarity === filter
    );

    return (
        <Wrapper>
            <PageHeader>
                <h2>NEXUS PARAGON</h2>
                <p>Your neural interface synchronization is at peak performance. You are currently in the top 0.4% of all AETHER pilots.</p>
            </PageHeader>

            <StatsRow>
                <StatItem>
                    <div className="label">TOTAL UNLOCKED</div>
                    <div className="value">4,821 <span className="sub">/ 6,000</span></div>
                </StatItem>
                <StatItem>
                    <div className="label">COMPLETION</div>
                    <div className="value">80.3%</div>
                </StatItem>
                <StatItem>
                    <div className="label">GLOBAL RANK</div>
                    <div className="value">#1,402</div>
                </StatItem>
            </StatsRow>

            <MainGrid>
                <LeftCol>
                    <FilterRow>
                        {FILTER_TABS.map(f => (
                            <RarityTab
                                key={f.key}
                                $active={filter === f.key}
                                $rarity={f.rarity}
                                onClick={() => setFilter(filter === f.key ? "all" : f.key)}
                            >
                                <span className="dot" /> {f.label} ({f.count.toLocaleString()})
                            </RarityTab>
                        ))}
                        <SortBtn>SORT: RECENT</SortBtn>
                    </FilterRow>

                    <AchievementList>
                        {filtered.map(ach => (
                            <AchievementRow key={ach.id} $rarity={ach.rarity}>
                                <AchIcon $rarity={ach.rarity}>
                                    {ach.unlocked ? <MdOutlineEmojiEvents /> : <MdLock />}
                                </AchIcon>
                                <AchInfo>
                                    <h4>{ach.title}</h4>
                                    <p>{ach.description}</p>
                                </AchInfo>
                                <AchMeta>
                                    <RarityLabel $rarity={ach.rarity}>{ach.rarity.toUpperCase()}</RarityLabel>
                                    {ach.unlocked ? (
                                        <UnlockDate>Unlocked: {ach.unlockDate}</UnlockDate>
                                    ) : (
                                        <ProgressMini>
                                            <div className="bar">
                                                <div className="fill" style={{ width: `${ach.progress}%` }} />
                                            </div>
                                            <span className="pct">{ach.progress}% Complete</span>
                                        </ProgressMini>
                                    )}
                                </AchMeta>
                            </AchievementRow>
                        ))}
                    </AchievementList>
                </LeftCol>

                <RightCol>
                    <PanelCard>
                        <PanelLabel>CURRENT PURSUIT</PanelLabel>
                        <PursuitHeader>
                            <h4>STARFALL PROTOCOL</h4>
                            <MdAutoAwesome />
                        </PursuitHeader>
                        <PursuitProgress>
                            <div className="meta">
                                <span>Global Progress</span>
                                <span>12 / 15 Stages</span>
                            </div>
                            <div className="bar">
                                <div className="fill" style={{ width: "80%" }} />
                            </div>
                        </PursuitProgress>
                        <ResumeBtn>RESUME MISSION</ResumeBtn>
                    </PanelCard>

                    <PanelCard>
                        <PanelLabel>RIVAL COMPARISON</PanelLabel>
                        <RivalRow>
                            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=XenonPulse" alt="Rival" />
                            <div>
                                <div className="name">Xenon_Pulse</div>
                                <div className="title">Top Tier Competitor</div>
                            </div>
                        </RivalRow>
                        <GameLabel>GAME: CYBER STRIKE</GameLabel>
                        <CompareBar $you>
                            <div className="meta"><span>You</span><span>92%</span></div>
                            <div className="bar"><div className="fill" style={{ width: "92%" }} /></div>
                        </CompareBar>
                        <CompareBar>
                            <div className="meta"><span>Xenon_Pulse</span><span>88%</span></div>
                            <div className="bar"><div className="fill" style={{ width: "88%" }} /></div>
                        </CompareBar>
                        <ChallengeBtn>SEND CHALLENGE</ChallengeBtn>
                    </PanelCard>

                    <PanelCard>
                        <ShowcaseLabel>EPIC SHOWCASE</ShowcaseLabel>
                        <ShowcaseGrid>
                            <ShowcaseItem><MdOutlineEmojiEvents /></ShowcaseItem>
                            <ShowcaseItem><MdAutoAwesome /></ShowcaseItem>
                            <ShowcaseItem><MdLock /></ShowcaseItem>
                            <ShowcaseItem $empty><MdAdd /></ShowcaseItem>
                        </ShowcaseGrid>
                    </PanelCard>
                </RightCol>
            </MainGrid>
        </Wrapper>
    );
};
