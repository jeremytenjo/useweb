/// <reference types="react" />
import type { BoxProps } from '@useweb/ui/Box';
export type PaletteProps = {
    colors: any;
    sx?: BoxProps['sx'];
};
export default function Palette(props: PaletteProps): JSX.Element;
