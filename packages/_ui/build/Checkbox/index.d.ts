import { type ReactElement } from 'react';
import { type BoxProps } from '@mui/material/Box';
import { type RegisterOptions } from 'react-hook-form';
import { type CheckboxProps as MuiCheckboxProps } from '@mui/material/Checkbox';
import type { FormFieldHeaderProps } from '@useweb/ui/FormFieldHeader';
export type CheckboxProps<FormSchema> = {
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
    forcedErrorMessage?: string;
    muiCheckboxProps?: MuiCheckboxProps;
    formFieldHeaderProps?: FormFieldHeaderProps;
    placeLabelRight?: boolean;
    placeLabelLeft?: boolean;
    horizontal?: boolean;
    preventLabelClick?: boolean;
    disableCheckIconHoverEffect?: boolean;
    enableControlledValue?: {
        value: boolean;
    };
    rectRadius?: string;
};
/**
 * @example
 * <Checkbox name='recipeQuery' />
 */
export default function Checkbox<FormSchema>(defaultProps: CheckboxProps<FormSchema>): JSX.Element;
