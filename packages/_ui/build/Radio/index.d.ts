import React, { type ReactElement } from 'react';
import { type BoxProps } from '@mui/material/Box';
import { type RegisterOptions } from 'react-hook-form';
import { type RadioProps as MuiRadioProps } from '@mui/material/Radio';
export type RadioProps<FormSchema> = {
    name: keyof FormSchema;
    sx?: BoxProps['sx'];
    hideErrorMessage?: boolean;
    innerSx?: BoxProps['sx'];
    errorSx?: BoxProps['sx'];
    id?: string;
    disabled?: boolean;
    required?: string;
    isRequired?: boolean;
    onChange?: (newValue: {
        value: boolean;
    }) => any;
    onInputClear?: () => any;
    registerProps?: RegisterOptions;
    validate?: RegisterOptions['validate'];
    label?: ReactElement | string;
    labelWrapperSx?: BoxProps['sx'];
    hint?: ReactElement | string;
    hintSx?: BoxProps['sx'];
    forcedErrorMessage?: string;
    muiRadioProps?: MuiRadioProps;
    labelRightIcon?: React.ReactNode;
};
/**
 * @example
 * <Radio name='recipeQuery' />
 */
export default function Radio<FormSchema>(defaultProps: RadioProps<FormSchema>): JSX.Element;
