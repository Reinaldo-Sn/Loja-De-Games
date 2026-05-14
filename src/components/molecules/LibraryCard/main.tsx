import { ActionButton, CardContainer, CardImage, CardInfo } from "./style";

type LibraryCardProps = {
    title: string;
    image: string;
    playTimeHours: number;
    installed: boolean;
};

export const LibraryCard = ({ title, image, playTimeHours, installed }: LibraryCardProps) => (
    <CardContainer>
        <CardImage src={image} alt={title} />
        <CardInfo>
            <h3>{title}</h3>
            <p className="playtime">{playTimeHours} hrs on record</p>
            <ActionButton $installed={installed}>
                {installed ? "PLAY" : "INSTALL"}
            </ActionButton>
        </CardInfo>
    </CardContainer>
);
