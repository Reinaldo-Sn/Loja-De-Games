import { Tag } from "./styles";

type TagProps = {
    text: string;
}

export const Tags = ({ text }: TagProps) => <Tag>{text}</Tag>