import React from 'react';
import type { BoxProps } from '@useweb/ui/Box';
export type ActionBoxCtasProps = {
    title?: string | React.ReactNode;
    singleCTA?: boolean;
    sx?: BoxProps['sx'];
    ctasSx?: BoxProps['sx'];
    loading?: boolean;
    ctas?: any;
    forceColumnsOnMobile?: boolean;
};
export default function ActionBoxCtas(defaultProps: ActionBoxCtasProps): JSX.Element;
