/// <reference types="react" />
import { LinkProps } from '@useweb/ui/Link';
export type FullLogoLinkProps = {
    width?: string;
    sx?: LinkProps['sx'];
    onClick?: () => void;
    href?: string;
};
/**
 * @example
 * <FullLogoLink />
 */
export default function FullLogoLink(props: FullLogoLinkProps): JSX.Element;
