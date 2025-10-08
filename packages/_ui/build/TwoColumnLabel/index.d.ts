import React from 'react';
import { type BoxProps } from '@useweb/ui/Box';
import type { SkeletonProps } from '@useweb/ui/Skeleton';
export type TwoColumnLabelProps = {
    title: string | number | undefined | React.ReactNode;
    value: string | number | undefined | React.ReactNode;
    titleSx?: BoxProps['sx'];
    valueSx?: BoxProps['sx'];
    sx?: BoxProps['sx'];
    textSx?: BoxProps['sx'];
    loading?: boolean;
    skeletonProps?: Partial<SkeletonProps>;
};
export default function TwoColumnLabel(defaultProps: TwoColumnLabelProps): JSX.Element;
