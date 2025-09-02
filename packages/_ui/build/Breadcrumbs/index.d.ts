import React from 'react';
import { type BoxProps } from '@useweb/ui/Box';
import { SkeletonProps } from '@useweb/ui/Skeleton';
import { type SvgIconProps } from '@mui/material/SvgIcon';
export type BreadcrumbsProps = {
    links: {
        label: string;
        url: string;
        content?: React.ReactNode;
        loading?: boolean;
    }[];
    sx?: BoxProps['sx'];
    separatorProps?: SeparatorIconProps;
    loading?: boolean;
    skeletonProps?: Partial<SkeletonProps>;
};
export default function Breadcrumbs(defaultProps: BreadcrumbsProps): JSX.Element;
type SeparatorIconProps = SvgIconProps & {
    size?: string;
};
export {};
