import { type ReactElement } from 'react';
import { type BoxProps } from '@mui/material/Box';
import { type RegisterOptions } from 'react-hook-form';
import type { FormFieldHeaderProps } from '@useweb/ui/FormFieldHeader';
export type CheckboxPillProps<FormSchema> = {
    name: keyof FormSchema;
    title: string;
    sx?: BoxProps['sx'];
    hideErrorMessage?: boolean;
    innerSx?: BoxProps['sx'];
    errorSx?: BoxProps['sx'];
    id?: string;
    disabled?: boolean;
    required?: string;
    onChange?: (newValue: {
        value: boolean;
    }) => any;
    onInputClear?: () => any;
    registerProps?: RegisterOptions;
    validate?: RegisterOptions['validate'];
    label?: ReactElement | string;
    forcedErrorMessage?: string;
    formFieldHeaderProps?: FormFieldHeaderProps;
    placeLabelRight?: boolean;
    placeLabelLeft?: boolean;
    horizontal?: boolean;
    preventLabelClick?: boolean;
    disableCheckIconHoverEffect?: boolean;
};
/**
 * @example
 * <CheckboxPill name='recipeQuery' />
 */
export default function CheckboxPill<FormSchema>(defaultProps: CheckboxPillProps<FormSchema>): JSX.Element;
