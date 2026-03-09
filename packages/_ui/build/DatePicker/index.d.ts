import type React from 'react';
import type { BoxProps } from '@useweb/ui/Box';
import { MobileDatePicker as MuiDatePicker } from '@mui/x-date-pickers/MobileDatePicker';
import { type RegisterOptions } from 'react-hook-form';
export type DatePickerValue = string;
export type DatePickerProps<FormSchema> = Omit<React.ComponentProps<typeof MuiDatePicker>, 'onChange'> & {
    name: keyof FormSchema;
    label?: string;
    dataId?: string;
    onChange?: (selectedDate: {
        value: DatePickerValue;
    }) => any;
    labelWrapperSx?: BoxProps['sx'];
    errorSx?: BoxProps['sx'];
    required?: string;
    isRequired?: boolean;
    registerProps?: RegisterOptions;
    forcedErrorMessage?: string;
    disabled?: boolean;
    hint?: string;
    hintSx?: BoxProps['sx'];
    labelRightIcon?: React.ReactNode;
};
/**
 * [API](https://mui.com/x/react-date-pickers/base-concepts/)
 *
 * @example
 * <DatePicker open={open} onClose={closeDatePicker}>Hello</DatePicker>
 */
export default function DatePicker<FormSchema>(defaultProps: DatePickerProps<FormSchema>): JSX.Element;
export declare const UiLocalizationProvider: (props: {
    children: any;
}) => JSX.Element;
