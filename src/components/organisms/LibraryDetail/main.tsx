import {
    MdPlayArrow, MdArrowDropDown, MdSettings,
    MdInfoOutline, MdFavoriteBorder, MdThumbUp, MdThumbDown
} from "react-icons/md";
import {
    Banner, BannerImg, BannerOverlay, DetailContainer, GameTitle,
    ControlsRow, PlayBtn, PlayDropdown, StatsGroup, StatBlock,
    AchievementBar, ActionIcons, ActionIconBtn, TabBar, TabItem,
    ContentArea, RecommendCard, BtnGroup, VoteBtn,
    UpdateSection, UpdateHeader, UpdateCard, UpdateCardImage,
    UpdateCardInfo, PatchItem, EmptyTab,
} from "./style";

export type GameUpdate = {
    date: string;
    title: string;
    description: string;
    image: string;
    minor?: string;
};

export type LibraryDetailProps = {
    title: string;
    banner: string;
    lastSession: string;
    timePlayed: string;
    achievements: { current: number; total: number };
    installed: boolean;
    activeTab: string;
    onTabChange: (tab: string) => void;
    updates: GameUpdate[];
};

const TABS = ["STORE PAGE", "DLC", "COMMUNITY HUB", "GUIDES", "WORKSHOP"];

const TitleParts = ({ title }: { title: string }) => {
    const colonIndex = title.indexOf(": ");
    if (colonIndex !== -1) {
        return (
            <>
                {title.slice(0, colonIndex + 1)}{" "}
                <span className="accent">{title.slice(colonIndex + 2)}</span>
            </>
        );
    }
    return <>{title}</>;
};

export const LibraryDetail = ({
    title, banner, lastSession, timePlayed, achievements, installed,
    activeTab, onTabChange, updates,
}: LibraryDetailProps) => (
    <DetailContainer>
        <Banner>
            <BannerImg src={banner} alt={title} />
            <BannerOverlay />
        </Banner>

        <GameTitle>
            <TitleParts title={title.toUpperCase()} />
        </GameTitle>

        <ControlsRow>
            <div className="play-group">
                <PlayBtn $installed={installed}>
                    <MdPlayArrow /> {installed ? "PLAY" : "INSTALL"}
                </PlayBtn>
                <PlayDropdown><MdArrowDropDown /></PlayDropdown>
            </div>

            <StatsGroup>
                <StatBlock>
                    <span className="label">LAST SESSION</span>
                    <span className="value">{lastSession}</span>
                </StatBlock>
                <StatBlock>
                    <span className="label">TIME PLAYED</span>
                    <span className="value">{timePlayed}</span>
                </StatBlock>
                <StatBlock>
                    <span className="label">ACHIEVEMENTS</span>
                    <AchievementBar>
                        <div
                            className="fill"
                            style={{ width: `${(achievements.current / achievements.total) * 100}%` }}
                        />
                    </AchievementBar>
                    <span className="value">{achievements.current}/{achievements.total}</span>
                </StatBlock>
            </StatsGroup>

            <ActionIcons>
                <ActionIconBtn title="Settings"><MdSettings /></ActionIconBtn>
                <ActionIconBtn title="Info"><MdInfoOutline /></ActionIconBtn>
                <ActionIconBtn title="Favorite"><MdFavoriteBorder /></ActionIconBtn>
            </ActionIcons>
        </ControlsRow>

        <TabBar>
            {TABS.map(tab => (
                <TabItem key={tab} $active={activeTab === tab} onClick={() => onTabChange(tab)}>
                    {tab}
                </TabItem>
            ))}
        </TabBar>

        <ContentArea>
            {activeTab === "STORE PAGE" ? (
                <>
                    <RecommendCard>
                        <p>
                            You have played for <strong>{timePlayed}</strong>.<br />
                            Would you recommend this game to others?
                        </p>
                        <BtnGroup>
                            <VoteBtn $variant="yes"><MdThumbUp /> Yes</VoteBtn>
                            <VoteBtn $variant="no"><MdThumbDown /> No</VoteBtn>
                            <VoteBtn $variant="maybe">Maybe later</VoteBtn>
                        </BtnGroup>
                    </RecommendCard>

                    {updates.map((update, i) => (
                        <UpdateSection key={i}>
                            <UpdateHeader>LATEST UPDATE — {update.date}</UpdateHeader>
                            <UpdateCard>
                                <UpdateCardImage src={update.image} alt={update.title} />
                                <UpdateCardInfo>
                                    <span className="tag">PATCH NOTES</span>
                                    <h4>{update.title}</h4>
                                    <p>{update.description}</p>
                                </UpdateCardInfo>
                            </UpdateCard>
                            {update.minor && (
                                <PatchItem>
                                    <MdSettings />
                                    <span>MINOR PATCH</span>
                                    <p>{update.minor}</p>
                                </PatchItem>
                            )}
                        </UpdateSection>
                    ))}
                </>
            ) : (
                <EmptyTab>{activeTab} — COMING SOON</EmptyTab>
            )}
        </ContentArea>
    </DetailContainer>
);
