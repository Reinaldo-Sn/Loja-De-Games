import { Link } from "react-router-dom";
import { MdStar, MdStarBorder } from "react-icons/md";
import { StoreCardContainer } from "./style";

type StoreCardProps = {
    id: number;
    title: string;
    image: string;
    price: number;
    originalPrice?: number;
    rating?: number;
    badge?: string;
};

export const StoreCard = ({ id, title, image, price, originalPrice, rating = 5, badge }: StoreCardProps) => {
    const discount = originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : null;

    return (
        <StoreCardContainer as={Link} to={`/game/${id}`}>
            {badge && <span className={`badge ${badge === "sale" ? "sale" : ""}`}>{badge === "sale" ? `-${discount}%` : badge.toUpperCase()}</span>}
            <img className="background-img" src={image} alt={title} />
            <div className="overlay">
                <h3>{title}</h3>
                <div className="rating">
                    {[1, 2, 3, 4, 5].map(s => (
                        s <= rating ? <MdStar key={s} /> : <MdStarBorder key={s} />
                    ))}
                </div>
                <div className="price-row">
                    <span className="current">R$ {price.toFixed(2)}</span>
                    {originalPrice && <span className="original">R$ {originalPrice.toFixed(2)}</span>}
                </div>
            </div>
        </StoreCardContainer>
    );
};
