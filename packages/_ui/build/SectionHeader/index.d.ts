import React from 'react';
import { type BoxProps } from '@mui/material/Box';
export type SectionHeaderProps = {
    title: string | React.ReactNode;
    subTitle?: string | React.ReactNode;
    icon?: React.ReactNode;
    sx?: BoxProps['sx'];
    loading?: boolean;
};
export default function SectionHeader(defaultProps: SectionHeaderProps): JSX.Element;
