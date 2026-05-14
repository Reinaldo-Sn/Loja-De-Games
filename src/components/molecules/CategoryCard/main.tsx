import { Link } from "react-router-dom";
import { CardContainer, CardTag, CardTitle, CardDesc, CardViewAll } from "./style";

type CategoryCardProps = {
    id: string;
    tag: string;
    title: string;
    description: string;
    image: string;
};

export const CategoryCard = ({ id, tag, title, description, image }: CategoryCardProps) => (
    <CardContainer $image={image} as={Link} to={`/categories/${id}`}>
        <CardTag>{tag}</CardTag>
        <div className="bottom">
            <CardTitle>{title}</CardTitle>
            <CardDesc>{description}</CardDesc>
            <CardViewAll className="view-all">VIEW ALL <span>→</span></CardViewAll>
        </div>
    </CardContainer>
);
