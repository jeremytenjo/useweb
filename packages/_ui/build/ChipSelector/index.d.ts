import React, { type ReactElement } from 'react';
import { type ChipProps } from '@useweb/ui/Chip';
import { type BoxProps } from '@useweb/ui/Box';
import { type SelectProps } from '@mui/material/Select';
import { type OutlinedInputProps } from '@mui/material/OutlinedInput';
export type OptionsProps = {
    label: string;
    value: string | number;
}[];
type SelectedOptionsValues = string[];
export type ChipSelectorProps<FormSchema> = {
    name: keyof FormSchema;
    placeholder?: string;
    onChange?: (props: {
        selectedOptions: OptionsProps;
        selectedOptionsValues: SelectedOptionsValues;
    }) => any;
    options?: OptionsProps;
    sx?: SelectProps['sx'];
    inputProps?: OutlinedInputProps;
    chipProps?: ChipProps;
    capitalizeOptionLabel?: boolean;
    label?: ReactElement | string;
    labelWrapperSx?: BoxProps['sx'];
    hint?: ReactElement | string;
    hintSx?: BoxProps['sx'];
    defaultValues?: SelectedOptionsValues;
    disabled?: boolean;
    labelRightIcon?: React.ReactNode;
};
/**
 * @example
 * <ChipSelector />
 */
export default function ChipSelector<FormSchema>(defaultProps: ChipSelectorProps<FormSchema>): JSX.Element;
export {};
