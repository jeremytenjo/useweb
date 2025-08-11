/// <reference types="react" />
import { type BoxProps } from '@useweb/ui/Box';
export type PriceDetailsLabelProps = {
    priceDollars: number;
    comparisonPriceDollars?: number;
    sx?: BoxProps['sx'];
    row?: boolean;
};
/**
 * @example
 * <PriceDetailsLabel />
 */
export default function PriceDetailsLabel(defaultProps: PriceDetailsLabelProps): JSX.Element;
