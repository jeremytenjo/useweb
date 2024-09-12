import React from 'react';
import { type BoxProps } from '@useweb/ui/Box';
import type { AppHeaderDesktopProps } from './components/AppHeaderDesktop/AppHeaderDesktop';
import type { AppHeaderMobileProps } from './components/AppHeaderMobile/AppHeaderMobile';
export type AppHeaderProps = {
    mobileHeaderProps: AppHeaderMobileProps;
    desktopHeaderProps: AppHeaderDesktopProps;
    topContent?: React.ReactNode;
    bottomContent?: React.ReactNode;
    sx?: BoxProps['sx'];
};
/**
 * @example
 * <AppHeader />
 */
export default function AppHeader(props: AppHeaderProps): JSX.Element;
