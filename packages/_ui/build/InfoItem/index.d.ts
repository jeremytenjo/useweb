import React from 'react';
import { type BoxProps } from '@useweb/ui/Box';
import type { AvatarProps } from '@useweb/ui/Avatar';
export type InfoItemProps = {
    title: string | React.ReactNode;
    titleSx?: BoxProps['sx'];
    avatar?: AvatarProps;
    disclaimer?: string;
    subTitle?: string | number;
    children?: any;
    subTitleSx?: BoxProps['sx'];
    loading?: boolean;
    reverseTextStyles?: boolean;
    sx?: BoxProps['sx'];
};
export default function InfoItem(defaultProps: InfoItemProps): JSX.Element;
