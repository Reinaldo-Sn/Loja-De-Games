import { StyledBadge } from "./style";

type BadgeProps = {
    label: string;
    variant?: "new" | "sale" | "featured" | "coming-soon";
};

export const Badge = ({ label, variant = "new" }: BadgeProps) => (
    <StyledBadge $variant={variant}>{label}</StyledBadge>
);
