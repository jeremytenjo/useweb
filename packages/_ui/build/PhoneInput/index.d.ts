import React, { type ReactElement } from 'react';
import { type BoxProps } from '@mui/material/Box';
import { type RegisterOptions } from 'react-hook-form';
import type { FeatureProps } from 'react-phone-number-input';
import { type Country } from 'react-phone-number-input';
export type PhoneInputProps<FormSchema> = {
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
    labelRightIcon?: React.ReactNode;
    defaultCountry?: Country;
    placeholder?: string;
    phoneInputLibProps?: FeatureProps<any>;
};
/**
 * @example
 * <PhoneInput name='recipeQuery' />
 */
export default function PhoneInput<FormSchema>(defaultProps: PhoneInputProps<FormSchema>): JSX.Element;
