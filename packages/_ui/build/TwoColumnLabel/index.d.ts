/// <reference types="react" />
import { type BoxProps } from '@useweb/ui/Box';
import type { SkeletonProps } from '@useweb/ui/Skeleton';
export type TwoColumnLabelProps = {
    title: string | number | undefined;
    value: string | number | undefined;
    titleSx?: BoxProps['sx'];
    valueSx?: BoxProps['sx'];
    sx?: BoxProps['sx'];
    textSx?: BoxProps['sx'];
    loading?: boolean;
    skeletonProps?: Partial<SkeletonProps>;
};
export default function TwoColumnLabel(defaultProps: TwoColumnLabelProps): JSX.Element;
