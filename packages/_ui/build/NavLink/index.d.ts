/// <reference types="react" />
import { type NextRouter } from 'next/router';
import { type LinkProps } from '@useweb/ui/Link';
export type NavLinkProps = {
    href: string;
    label?: any;
    icon?: any;
    sx?: LinkProps['sx'];
    textSx?: LinkProps['sx'];
    iconColorProp?: 'fill' | 'stroke';
    exact?: boolean;
    'data-id'?: string;
    onClick?: () => void;
    scroll?: boolean;
    activeSx?: LinkProps['sx'];
    disabled?: boolean;
    isActiveFn?: (props: {
        router: NextRouter;
    }) => {
        isActive: boolean;
    };
    isActiveColor?: string;
    isInactiveColor?: string;
};
export default function NavLink(defaultProps: NavLinkProps): JSX.Element;
export type GetIsUrlActiveProps = {
    href: string;
    pathname: string;
    exact?: boolean;
};
export declare function getIsUrlActive(props: GetIsUrlActiveProps): boolean;
