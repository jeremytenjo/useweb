import React from 'react';
import { type BoxProps } from '@useweb/ui/Box';
export type PriceDetailsLabelProps = {
    priceDollars: number;
    comparisonPriceDollars?: number;
    sx?: BoxProps['sx'];
    row?: boolean;
    discountLabel?: React.ReactNode;
    priceSx?: BoxProps['sx'];
    comparisonPriceSx?: BoxProps['sx'];
    salePercentageSx?: BoxProps['sx'];
};
/**
 * @example
 * <PriceDetailsLabel />
 */
export default function PriceDetailsLabel(defaultProps: PriceDetailsLabelProps): JSX.Element;
