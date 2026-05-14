import { RecentCardContainer } from "./style";

type RecentGameCardProps = {
    title: string;
    image: string;
    lastPlayed: string;
    progressLabel: string;
    progressValue: number;
};

export const RecentGameCard = ({ title, image, lastPlayed, progressLabel, progressValue }: RecentGameCardProps) => (
    <RecentCardContainer>
        <img src={image} alt={title} />
        <div className="info">
            <div>
                <h3>{title}</h3>
                <p className="last-played">Última vez: {lastPlayed}</p>
                <div className="progress-section">
                    <div className="label-row">
                        <span>{progressLabel}</span>
                        <span>{progressValue}%</span>
                    </div>
                    <div className="progress-bar">
                        <div className="fill" style={{ width: `${progressValue}%` }} />
                    </div>
                </div>
            </div>
            <button>JOGAR</button>
        </div>
    </RecentCardContainer>
);
