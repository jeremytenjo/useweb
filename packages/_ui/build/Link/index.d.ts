import * as React from 'react';
import type { LinkProps as NextLinkProps } from 'next/link';
import type { LinkProps as MuiLinkProps } from '@mui/material/Link';
interface NextLinkComposedProps extends Omit<NextLinkProps, 'href' | 'as' | 'onClick' | 'onMouseEnter'> {
    to: NextLinkProps['href'];
    linkAs?: NextLinkProps['as'];
    dynamicHref?: DynamicHrefProps;
}
export declare const NextLinkComposed: React.ForwardRefExoticComponent<NextLinkComposedProps & React.RefAttributes<HTMLAnchorElement>>;
type DynamicHrefProps = {
    pathname: string;
    query: {
        [key: string]: string | undefined | string[];
    };
};
export type LinkProps = {
    as?: NextLinkProps['as'];
    href: NextLinkProps['href'];
    linkAs?: NextLinkProps['as'];
    sx?: MuiLinkProps['sx'];
    newTab?: boolean;
    onNavigate?: NextLinkComposedProps['onNavigate'];
    dynamicHref?: DynamicHrefProps;
} & Omit<NextLinkComposedProps, 'to' | 'linkAs' | 'href'> & Omit<MuiLinkProps, 'href' | 'nonce' | 'onResize' | 'onResizeCapture'>;
export type LinkComponent = React.ForwardRefExoticComponent<LinkProps & React.RefAttributes<HTMLAnchorElement>>;
declare const Link: LinkComponent;
export default Link;
export declare const replaceSlugsWithQueries: (props: {
    dynamicHref: LinkProps['dynamicHref'];
}) => string;
