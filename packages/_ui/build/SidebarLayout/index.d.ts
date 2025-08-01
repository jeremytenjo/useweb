/// <reference types="react" />
import type { BoxProps } from '@useweb/ui/Box';
import type { LinkTabsProps } from '@useweb/ui/LinkTabs';
export type SidebarLayoutProps = {
    children: any;
    sidebarComponent: any;
    aboveLinksContent?: any;
    underLinksContent?: any;
    navLinks?: LinkTabsProps;
    navLinksAffixComponent?: any;
    hideSidebarOnMobile?: boolean;
    sx?: BoxProps['sx'];
    sidebarSx?: BoxProps['sx'];
    contentSx?: BoxProps['sx'];
    banner?: {
        src: string;
        loading: boolean;
    };
    reverseSidebarPosition?: boolean;
    plainContentStyles: boolean;
    plainSidebarStyles: boolean;
    moveSidebarBelowContentOnMobile?: boolean;
};
export default function SidebarLayout(props: SidebarLayoutProps): JSX.Element;
