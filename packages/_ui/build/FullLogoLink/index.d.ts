/// <reference types="react" />
import { LinkProps } from '@useweb/ui/Link';
export type FullLogoLinkProps = {
    width?: string;
    sx?: LinkProps['sx'];
    onClick?: () => void;
    overrideHref?: string;
};
/**
 * @example
 * <FullLogoLink />
 */
export default function FullLogoLink(props: FullLogoLinkProps): JSX.Element;
