import { DiscountBadge, OriginalPrice, PriceContainer, SalePrice } from "./style";

type PriceProps = {
    value: number;
    originalValue?: number;
    currency?: string;
};

export const Price = ({ value, originalValue, currency = "R$" }: PriceProps) => {
    const discount = originalValue ? Math.round((1 - value / originalValue) * 100) : 0;

    return (
        <PriceContainer>
            {originalValue && (
                <>
                    <DiscountBadge>-{discount}%</DiscountBadge>
                    <OriginalPrice>{currency} {originalValue.toFixed(2)}</OriginalPrice>
                </>
            )}
            <SalePrice $onSale={!!originalValue}>{currency} {value.toFixed(2)}</SalePrice>
        </PriceContainer>
    );
};
