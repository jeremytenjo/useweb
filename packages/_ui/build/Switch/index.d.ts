import React from 'react';
import { type SwitchProps as MuiSwitchProps } from '@mui/material/Switch';
import { type RegisterOptions } from 'react-hook-form';
import type { BoxProps } from '@useweb/ui/Box';
export type SwitchProps<FormSchema> = {
    name: keyof FormSchema;
    label?: string;
    sx?: MuiSwitchProps['sx'];
    onChange?: (newValue: {
        value: boolean;
    }) => any;
    muiSwitchProps?: MuiSwitchProps;
    disabled?: boolean;
    errorSx?: BoxProps['sx'];
    validate?: RegisterOptions['validate'];
    forcedErrorMessage?: string;
    required?: string;
    isRequired?: boolean;
    registerProps?: RegisterOptions;
    labelRightIcon?: React.ReactNode;
    labelWrapperSx?: BoxProps['sx'];
    hint?: string;
    hintSx?: BoxProps['sx'];
    labelComponent?: React.ReactNode;
    spinnerColor?: string;
    loading?: boolean;
};
export default function Switch<FormSchema>(defaultProps: SwitchProps<FormSchema>): JSX.Element;
export declare const SwitchSpinner: (props: {
    color: string;
    sx?: BoxProps['sx'];
}) => JSX.Element;
