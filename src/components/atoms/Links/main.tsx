import { Link } from "./style";

interface LinksProps {
    to: string;
    label: string;
}

export const Links = ({ to, label }: LinksProps) => {
    return <Link to={to}>{label}</Link>;
}