import { type ReactElement } from 'react';
import { type BoxProps } from '@mui/material/Box';
import { type RegisterOptions } from 'react-hook-form';
import { type SliderProps as MuiRangeSliderProps } from '@mui/material/Slider';
import type { FormFieldHeaderProps } from '@useweb/ui/FormFieldHeader';
export type RangeSliderProps<FormSchema> = {
    minName: keyof FormSchema;
    maxName: keyof FormSchema;
    min: number;
    max: number;
    sx?: BoxProps['sx'];
    hideErrorMessage?: boolean;
    innerSx?: BoxProps['sx'];
    errorSx?: BoxProps['sx'];
    disabled?: boolean;
    required?: string;
    isRequired?: boolean;
    onChange?: (newValue: {
        value: MuiRangeSliderProps['value'];
    }) => any;
    registerProps?: RegisterOptions;
    validate?: RegisterOptions['validate'];
    label?: ReactElement | string;
    forcedErrorMessage?: string;
    muiRangeSliderProps?: MuiRangeSliderProps;
    formFieldHeaderProps?: FormFieldHeaderProps;
    labelPrefix?: ValuePreviewProps['labelPrefix'];
    minValueAffix?: string;
    maxValueAffix?: string;
};
/**
 * @example
 * <RangeSlider minName='minAge' maxName='maxAge' min={1} max={100} />
 */
export default function RangeSlider<FormSchema>(defaultProps: RangeSliderProps<FormSchema>): JSX.Element;
type ValuePreviewProps = {
    label: RangeSliderProps<any>['label'];
    value: number;
    labelPrefix?: string;
    onChange: (props: {
        value: number;
    }) => any;
    minValue: number;
    maxValue: number;
    minOrMax: 'min' | 'max';
    currentMinValue: number;
    currentMaxValue: number;
    valueAffix: string;
};
export {};
