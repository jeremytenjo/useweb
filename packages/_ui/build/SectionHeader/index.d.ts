import React from 'react';
import { type BoxProps } from '@mui/material/Box';
import { SkeletonProps } from '@useweb/ui/Skeleton';
export type SectionHeaderProps = {
    title: string | React.ReactNode;
    titleSx?: BoxProps['sx'];
    titleWrapperSx?: BoxProps['sx'];
    subTitle?: string | React.ReactNode;
    subTitleSx?: BoxProps['sx'];
    icon?: React.ReactNode;
    sx?: BoxProps['sx'];
    loading?: boolean;
    skeletonProps?: Partial<SkeletonProps>;
};
export default function SectionHeader(defaultProps: SectionHeaderProps): JSX.Element;
