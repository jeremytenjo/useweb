/// <reference types="react" />
import { type BoxProps } from '@useweb/ui/Box';
import { type LinkTabProps } from '@useweb/ui/LinkTab';
export type LinkTabsProps<LinksMetadata = any> = {
    links: LinkTabProps<LinksMetadata>[];
    urlBase?: string | undefined;
    isActiveFn?: LinkTabsListProps['isActiveFn'];
    title?: string;
    sx?: BoxProps['sx'];
    selectSx?: BoxProps['sx'];
    linksSx?: BoxProps['sx'];
    preventRedirect?: boolean;
    preventRouterLinkedSelectRedirect?: boolean;
    controlledValue?: string | number;
    onChange?: (props: {
        value: string;
    }) => any;
    onRouterLinkedSelectChange?: (props: {
        value: string;
    }) => any;
    shallow?: boolean;
    routerLinkedSelectControlledValue?: string | undefined;
};
/**
 * @example
 * <LinkTabs />
 */
export default function LinkTabs(defaultProps: LinkTabsProps): JSX.Element;
export type LinkTabsListProps = {
    links: LinkTabsProps['links'];
    urlBase?: LinkTabsProps['urlBase'];
    isActiveFn?: LinkTabProps['isActiveFn'];
    sx?: BoxProps['sx'];
    linksSx?: BoxProps['sx'];
    preventRedirect?: LinkTabsProps['preventRedirect'];
    onChange?: LinkTabsProps['onChange'];
    controlledValue?: LinkTabsProps['controlledValue'];
    shallow?: boolean;
    'data-id'?: string;
};
export declare const LinkTabsList: (props: LinkTabsListProps) => JSX.Element;
