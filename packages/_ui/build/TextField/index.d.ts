import React, { type ReactElement } from 'react';
import { type BoxProps } from '@mui/material/Box';
import { type RegisterOptions } from 'react-hook-form';
export type TextFieldProps<FormSchema> = {
    name: keyof FormSchema;
    placeholder?: string;
    sx?: BoxProps['sx'];
    innerSx?: BoxProps['sx'];
    errorSx?: BoxProps['sx'];
    id?: string;
    disabled?: boolean;
    inputProps?: React.HTMLProps<HTMLInputElement> | (React.HTMLProps<HTMLTextAreaElement> & {
        'data-id'?: string;
    });
    required?: string;
    isRequired?: boolean;
    onChange?: (newValue: {
        value: string | number;
        event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>;
    }) => any;
    onInputClear?: () => any;
    LeftIcon?: any;
    RightIcon?: any;
    resetIcon?: any;
    clearComponent?: any;
    type?: string;
    registerProps?: RegisterOptions;
    validate?: RegisterOptions['validate'];
    label?: ReactElement | string;
    labelWrapperSx?: BoxProps['sx'];
    labelRightIcon?: React.ReactNode;
    hint?: ReactElement | string;
    hintSx?: BoxProps['sx'];
    multiline?: boolean;
    hideClearComponent?: boolean;
    forcedErrorMessage?: string;
    rows?: number;
    maxLength?: number;
    maxLengthLabel?: (props: {
        maxLength: number;
        valueLength: number;
    }) => ReactElement | string;
    noPaddingLeftIcon?: boolean;
    noPaddingRightIcon?: boolean;
};
/**
 * @example
 * <TextField name='recipeQuery' placeholder='Search recipe' />
 */
export default function TextField<FormSchema>(defaultProps: TextFieldProps<FormSchema>): JSX.Element;
export declare const inputFieldSx: BoxProps['sx'];
export declare const DefaultTextFieldClearComponent: (props: {
    onClick: () => any;
    value: any;
    name?: string;
    RightIcon?: TextFieldProps<any>['RightIcon'];
    resetIcon?: TextFieldProps<any>['resetIcon'];
    sx?: BoxProps['sx'];
}) => JSX.Element;
