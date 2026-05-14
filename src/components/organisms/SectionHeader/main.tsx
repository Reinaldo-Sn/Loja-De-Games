import { SectionHeaderContainer } from "./style";
import { Links } from "../../atoms/Links/main";

type SectionHeaderProps = {
    title: string;
    linkTo?: string;
};

export const SectionHeader = ({ title, linkTo }: SectionHeaderProps) => (
    <SectionHeaderContainer>
        <h2>{title}</h2>
        {linkTo && <Links to={linkTo} label="Ver todos" />}
    </SectionHeaderContainer>
);
