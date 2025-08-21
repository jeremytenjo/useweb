/// <reference types="react" />
import { type BoxProps } from '@useweb/ui/Box';
export type LogoProps = {
    width?: string;
    height?: string;
    sx?: BoxProps['sx'];
    onClick?: () => void;
};
/**
 * @example
 * <Logo />
 */
export default function Logo(props: LogoProps): JSX.Element;
