import React from 'react';
import { type BoxProps } from '@useweb/ui/Box';
import type { AppHeaderDesktopProps } from './components/AppHeaderDesktop/AppHeaderDesktop';
import type { AppHeaderMobileProps } from './components/AppHeaderMobile/AppHeaderMobile';
type UseAppHeaderStoreProps = {
    openDrawer: boolean;
    setOpenDrawer: (openDrawer: {
        value: boolean;
    }) => any;
};
export declare const useAppHeaderStore: import("zustand").UseBoundStore<import("zustand").StoreApi<UseAppHeaderStoreProps>>;
export type AppHeaderProps = {
    mobileHeaderProps: AppHeaderMobileProps;
    desktopHeaderProps: AppHeaderDesktopProps;
    topContent?: React.ReactNode;
    bottomContent?: React.ReactNode;
    sx?: BoxProps['sx'];
    className?: string;
};
/**
 * @example
 * <AppHeader />
 */
export default function AppHeader(props: AppHeaderProps): JSX.Element;
export {};
