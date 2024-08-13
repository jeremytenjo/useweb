/// <reference types="react" />
import type { BoxProps } from '@useweb/ui/Box';
export type TableProps = {
    children: any;
    sx?: BoxProps['sx'];
    'data-id'?: string;
};
export default function Table(defaultProps: TableProps): JSX.Element;
