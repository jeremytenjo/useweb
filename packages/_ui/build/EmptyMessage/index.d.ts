import React from 'react';
import { type BoxProps } from '@mui/material/Box';
import type { LinkProps } from '@useweb/ui/Link';
import type { ButtonProps } from '@useweb/ui/Button';
export type EmptyMessageProps = {
    title?: string;
    subTitle?: string;
    icon?: React.ReactNode;
    link?: {
        href: string;
        label: string;
        linkProps?: Partial<LinkProps>;
        buttonProps?: Partial<ButtonProps>;
    };
    content?: any;
    sx?: BoxProps['sx'];
    loading?: boolean;
    topContent?: any;
};
export default function EmptyMessage(defaultProps: EmptyMessageProps): JSX.Element;
