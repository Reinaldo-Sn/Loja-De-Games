import { Link } from "react-router-dom";
import { GameCardContainer, GameCardImage, GameCardInfo } from "./style";
import { Price } from "../../atoms/Price/main";
import { Badge } from "../../atoms/Badge/main";

type GameCardProps = {
    id: number;
    title: string;
    image: string;
    price: number;
    originalPrice?: number;
    badge?: string;
    genre: string;
};

export const GameCard = ({ id, title, image, price, originalPrice, badge, genre }: GameCardProps) => (
    <GameCardContainer as={Link} to={`/game/${id}`}>
        {badge && <Badge label={badge} />}
        <GameCardImage src={image} alt={title} />
        <GameCardInfo>
            <span className="genre">{genre}</span>
            <h3>{title}</h3>
            <Price value={price} originalValue={originalPrice} />
        </GameCardInfo>
    </GameCardContainer>
);
