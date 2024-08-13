import React, { type ReactElement } from 'react';
import { type BoxProps } from '@mui/material/Box';
import { type RegisterOptions } from 'react-hook-form';
export type CounterProps<FormSchema> = {
    name: keyof FormSchema;
    sx?: BoxProps['sx'];
    hideErrorMessage?: boolean;
    innerSx?: BoxProps['sx'];
    errorSx?: BoxProps['sx'];
    id?: string;
    disabled?: boolean;
    required?: string;
    onChange?: (newValue: {
        value: string | number;
    }) => any;
    onInputClear?: () => any;
    registerProps?: RegisterOptions;
    validate?: RegisterOptions['validate'];
    label?: ReactElement | string;
    labelWrapperSx?: BoxProps['sx'];
    hint?: ReactElement | string;
    hintSx?: BoxProps['sx'];
    forcedErrorMessage?: string;
    max?: number;
    min?: number;
    labelRightIcon?: React.ReactNode;
};
/**
 * @example
 * <Counter name='recipeQuery' />
 */
export default function Counter<FormSchema>(defaultProps: CounterProps<FormSchema>): JSX.Element;
