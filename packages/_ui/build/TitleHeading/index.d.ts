import React from 'react';
import type { BoxProps } from '@useweb/ui/Box';
export type TitleHeadingProps = {
    title: string | React.ReactNode;
    subTitle?: string | React.ReactNode;
    size?: 1 | 2 | 3 | 4;
    sx?: BoxProps['sx'];
    loading?: boolean;
    titleSx?: BoxProps['sx'];
    subTitleSx?: BoxProps['sx'];
    link?: {
        href: string;
        label: string;
    };
    titleIconPrefix?: React.ReactNode;
    titleIconAffix?: React.ReactNode;
};
export default function TitleHeading(props: TitleHeadingProps): JSX.Element;
export declare const TitleHeading_fontSize: {
    title: {
        1: string[];
        2: string[];
        3: string[];
        4: string[];
    };
    subTitle: {
        1: string[];
        2: string[];
    };
};
