import React from 'react';
import type { DrawerProps } from '@useweb/ui/Drawer';
type AppHeaderMobileMenuStoreProps = {
    openDrawer: boolean;
    setOpenDrawer: (openDrawer: {
        value: boolean;
    }) => any;
};
export declare const useAppHeaderMobileMenuStore: import("zustand").UseBoundStore<import("zustand").StoreApi<AppHeaderMobileMenuStoreProps>>;
export type AppHeaderMobileProps = {
    barContent: React.ReactNode;
    drawerContent: React.ReactNode;
    drawerProps?: Partial<DrawerProps>;
};
export default function AppHeaderMobile(props: AppHeaderMobileProps): JSX.Element;
export {};
