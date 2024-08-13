import React, { type ReactElement } from 'react';
import { type BoxProps } from '@mui/material/Box';
import { type RegisterOptions } from 'react-hook-form';
import { type RatingProps as MuiRatingInputProps } from '@mui/material/Rating';
export type RatingInputProps<FormSchema> = {
    name: keyof FormSchema;
    sx?: BoxProps['sx'];
    hideErrorMessage?: boolean;
    innerSx?: BoxProps['sx'];
    errorSx?: BoxProps['sx'];
    disabled?: boolean;
    required?: string;
    isRequired?: boolean;
    onChange?: (newValue: {
        value: number;
    }) => any;
    onInputClear?: () => any;
    registerProps?: RegisterOptions;
    validate?: RegisterOptions['validate'];
    label?: ReactElement | string;
    labelWrapperSx?: BoxProps['sx'];
    hint?: ReactElement | string;
    hintSx?: BoxProps['sx'];
    forcedErrorMessage?: string;
    muiRatingInputProps?: MuiRatingInputProps;
    labelRightIcon?: React.ReactNode;
};
/**
 * @example
 * <RatingInput name='recipeQuery' />
 */
export default function RatingInput<FormSchema>(defaultProps: RatingInputProps<FormSchema>): JSX.Element;
