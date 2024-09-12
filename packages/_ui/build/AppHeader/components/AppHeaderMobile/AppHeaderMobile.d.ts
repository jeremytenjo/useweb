import React from 'react';
import type { DrawerProps } from '@useweb/ui/Drawer';
export type AppHeaderMobileProps = {
    barContent: React.ReactNode;
    drawerContent: React.ReactNode;
    drawerProps?: Partial<DrawerProps>;
};
export default function AppHeaderMobile(props: AppHeaderMobileProps): JSX.Element;
