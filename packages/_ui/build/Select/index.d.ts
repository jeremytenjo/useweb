import React, { type ReactElement } from 'react';
import { type BoxProps } from '@useweb/ui/Box';
import { type NativeSelectProps } from '@mui/material/NativeSelect';
export type OptionProps<OptionValueSchema = string | number> = {
    label: string;
    value: OptionValueSchema;
};
export type SelectProps<FormSchema, OptionValueSchema> = {
    name: keyof FormSchema;
    placeholder?: string;
    options?: OptionProps<OptionValueSchema>[];
    defaultValue?: OptionValueSchema;
    sx?: NativeSelectProps['sx'];
    optionSx?: NativeSelectProps['sx'];
    onChange?: (props: {
        event: any;
        value: any;
    }) => any;
    muiSelectProps?: NativeSelectProps;
    children?: any;
    controlledValue?: SelectProps<FormSchema, OptionValueSchema>['defaultValue'];
    label?: ReactElement | string;
    labelWrapperSx?: BoxProps['sx'];
    hint?: ReactElement | string;
    hintSx?: BoxProps['sx'];
    disabled?: boolean;
    labelRightIcon?: React.ReactNode;
};
export default function Select<FormSchema, OptionValueSchema>(defaultProps: SelectProps<FormSchema, OptionValueSchema>): JSX.Element;
