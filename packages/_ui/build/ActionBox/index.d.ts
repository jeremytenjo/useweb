/// <reference types="react" />
import type { BoxProps } from '@useweb/ui/Box';
import { type SectionHeaderProps } from '@useweb/ui/SectionHeader';
import { type ActionBoxCtasProps } from '@useweb/ui/ActionBoxCtas';
export type ActionBoxProps = {
    children?: any;
    headerProps?: SectionHeaderProps;
    ['data-id']?: string;
    sx?: BoxProps['sx'];
    childrenSx?: BoxProps['sx'];
    loading?: boolean;
    hideCTAs?: boolean;
    ctas?: ActionBoxCtasProps['ctas'];
    title?: ActionBoxCtasProps['title'];
    singleCTA?: ActionBoxCtasProps['singleCTA'];
    actionBoxCtasProps?: ActionBoxCtasProps;
    wrapperProps?: Partial<BoxProps>;
    id?: string;
};
export default function ActionBox(defaultProps: ActionBoxProps): JSX.Element;
export type ActionBoxHeaderProps = SectionHeaderProps;
export declare const ActionBoxHeader: (props: ActionBoxHeaderProps) => JSX.Element;
