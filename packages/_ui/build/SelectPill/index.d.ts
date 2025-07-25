import React, { type ReactElement } from 'react';
import { type BoxProps } from '@mui/material/Box';
import { type RegisterOptions } from 'react-hook-form';
import { PillProps } from '@useweb/ui/Pill';
export type SelectPillProps<FormSchema, OptionValueSchema = string> = {
    name: keyof FormSchema;
    options: {
        label: string;
        value: OptionValueSchema;
        disabled?: boolean;
    }[];
    sx?: BoxProps['sx'];
    hideErrorMessage?: boolean;
    innerSx?: BoxProps['sx'];
    errorSx?: BoxProps['sx'];
    id?: string;
    disabled?: boolean;
    required?: string;
    isRequired?: boolean;
    onChange?: (newValue: {
        value: OptionValueSchema;
    }) => any;
    registerProps?: RegisterOptions;
    validate?: RegisterOptions['validate'];
    label?: ReactElement | string;
    labelWrapperSx?: BoxProps['sx'];
    hint?: ReactElement | string;
    hintSx?: BoxProps['sx'];
    forcedErrorMessage?: string;
    labelRightIcon?: React.ReactNode;
    pillSx?: PillProps['sx'];
};
/**
 * @example
 * <SelectPill name='pill' options={[]} />
 */
export default function SelectPill<FormSchema, OptionValueSchema>(defaultProps: SelectPillProps<FormSchema, OptionValueSchema>): JSX.Element;
