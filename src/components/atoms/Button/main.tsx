import { StyledButton } from "./style";

type ButtonProps =
    {
        variant: "text";
        label: string;
        secondary?: boolean;
        onClick?: () => void
    } |
    {
        variant: "icon";
        icon: React.ReactNode;
        onClick?: () => void
    };

export const Button = (props: ButtonProps) => (
    <StyledButton
        variant={props.variant}
        $secondary={props.variant === "text" ? props.secondary : undefined}
        onClick={props.onClick}
    >
        {props.variant === "text" ? props.label : props.icon}
    </StyledButton>
);
