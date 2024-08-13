/// <reference types="react" />
import { type BoxProps } from '@useweb/ui/Box';
export type PillProps = {
    label: string;
    selected: boolean;
    disabled?: boolean;
    sx?: BoxProps['sx'];
    onClick?: () => any;
};
export default function Pill(defaultProps: PillProps): JSX.Element;
