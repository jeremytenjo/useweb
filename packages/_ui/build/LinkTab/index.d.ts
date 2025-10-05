/// <reference types="react" />
import { type LinkProps } from '@useweb/ui/Link';
import type { NextRouter } from 'next/router';
export type LinkTabProps<MetadataSchema = any> = {
    label: string;
    labelOverride?: string;
    hrefOverride?: string;
    disabled?: boolean;
    urlBase?: string;
    isExact?: boolean;
    dynamicHref?: LinkProps['dynamicHref'];
    quantity?: number | string;
    labelPrefix?: any;
    preventRedirect?: boolean;
    controlledValue?: string | number;
    isActiveFn?: (props: {
        href: string;
        pathname: string;
    }) => {
        isActive: boolean;
    };
    isDefaultFn?: (props: {
        router: NextRouter;
    }) => {
        isDefault: boolean;
    };
    onChange?: (props: {
        value: string;
        linkProps: Omit<LinkTabProps<MetadataSchema>, 'onChange'>;
    }) => any;
    sx?: LinkProps['sx'];
    shallow?: boolean;
    loading?: boolean;
    overrideSelectOptionValue?: string;
    metadata?: MetadataSchema;
    forceInactive?: (p: {
        pathname: string;
    }) => {
        isInactive: boolean;
    };
};
/**
 * @example
 * <LinkTab />
 */
export default function LinkTab(defaultProps: LinkTabProps): JSX.Element;
export declare const cleanLink: (cleanLinkProps: LinkTabProps) => string;
