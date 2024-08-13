import React from 'react';
import type { BoxProps } from '@useweb/ui/Box';
export type FormFieldHeaderProps = {
    sx?: BoxProps['sx'];
    label?: any;
    labelLeftIcon?: React.ReactNode;
    labelRightIcon?: React.ReactNode;
    labelSx?: BoxProps['sx'];
    hint?: any;
    hintSx?: any;
    onClick?: () => any;
};
export default function FormFieldHeader(defaultProps: FormFieldHeaderProps): JSX.Element;
export type FormFieldHeaderWithChildrenProps = {
    title: string;
    content: any;
    formFieldHeaderProps?: Partial<FormFieldHeaderProps>;
    sx?: BoxProps['sx'];
};
export declare const FormFieldHeaderWithChildren: (props: FormFieldHeaderWithChildrenProps) => JSX.Element;
