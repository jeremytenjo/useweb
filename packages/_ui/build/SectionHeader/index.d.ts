import React from 'react';
import { type BoxProps } from '@mui/material/Box';
export type SectionHeaderProps = {
    title: string | React.ReactNode;
    titleSx?: BoxProps['sx'];
    subTitle?: string | React.ReactNode;
    subTitleSx?: BoxProps['sx'];
    icon?: React.ReactNode;
    sx?: BoxProps['sx'];
    loading?: boolean;
};
export default function SectionHeader(defaultProps: SectionHeaderProps): JSX.Element;
