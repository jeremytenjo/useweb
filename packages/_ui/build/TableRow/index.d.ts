/// <reference types="react" />
import type { BoxProps } from '@useweb/ui/Box';
export type TableRowProps = {
    gridTemplateColumns: string | string[] | {
        xs?: string;
        sm?: string;
        md?: string;
        lg?: string;
    };
    columns: {
        content: any;
        sx?: BoxProps['sx'];
    }[];
    loading?: boolean;
    isHeader?: boolean;
    isLast?: boolean;
    sx?: BoxProps['sx'];
};
export default function TableRow(defaultProps: TableRowProps): JSX.Element;
type TableRowSkeletonsProps = {
    gridTemplateColumns: string;
    columnsLength: number;
    isLast?: boolean;
    rowsLength?: number;
};
export declare function TableRowSkeletons(props: TableRowSkeletonsProps): JSX.Element;
export {};
