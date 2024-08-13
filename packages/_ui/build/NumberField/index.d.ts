import type { ReactElement } from 'react';
import React from 'react';
import type { CustomFieldProps } from '@useweb/ui/CustomField';
import type { BoxProps } from '@useweb/ui/Box';
export type NumberFieldProps<FormSchema> = {
    name: keyof FormSchema;
    placeholder?: string;
    sx?: BoxProps['sx'];
    isCurrency?: boolean;
    inputProps?: React.HTMLProps<HTMLInputElement> & {
        'data-id'?: string;
    };
    label?: ReactElement | string;
    labelSx?: BoxProps['sx'];
    labelRightIcon?: React.ReactNode;
    hint?: ReactElement | string;
    hintSx?: BoxProps['sx'];
    innerSx?: BoxProps['sx'];
    isRequired?: boolean;
    required?: string;
    validate?: CustomFieldProps<FormSchema, any>['validate'];
    LeftIcon?: any;
    RightIcon?: any;
    resetIcon?: any;
    disabled?: boolean;
    clearComponent?: any;
    hideClearComponent?: boolean;
    onChange?: (newValue: {
        value: string | number;
    }) => any;
    onInputClear?: () => any;
};
export default function NumberField<FormSchema>(defaultProps: NumberFieldProps<FormSchema>): JSX.Element;
