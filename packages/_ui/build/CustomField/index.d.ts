import React from 'react';
import type { BoxProps } from '@useweb/ui/Box';
import { type RegisterOptions } from 'react-hook-form';
import { type FormFieldHeaderProps } from '@useweb/ui/FormFieldHeader';
import type { FormFieldErrorProps } from '@useweb/ui/FormFieldError';
export type CustomFieldProps<FormSchema, Name extends keyof FormSchema> = {
    name: Name;
    children: React.ReactNode;
    'data-id'?: string;
    header?: FormFieldHeaderProps;
    error?: FormFieldErrorProps;
    sx?: BoxProps['sx'];
    forcedErrorMessage?: string;
    onChange?: (newValue: {
        value: FormSchema[Name];
    }) => any;
    isRequired?: boolean;
    required?: string;
    registerProps?: RegisterOptions;
    validate?: RegisterOptions['validate'];
};
export default function CustomField<FormSchema, Name extends keyof FormSchema>(props: CustomFieldProps<FormSchema, Name>): JSX.Element;
export type UseCustomFieldProps<FormSchema, Name extends keyof FormSchema> = {
    name: Name;
    onChange?: (newValue: {
        value: FormSchema[Name];
    }) => any;
};
export declare function useCustomField<FormSchema, Name extends keyof FormSchema>(props: UseCustomFieldProps<FormSchema, Name>): {
    value: FormSchema[Name];
    setValue: (p: {
        value: FormSchema[Name];
    }) => void;
    defaultValues: FormSchema[Name];
    formContext: import("react-hook-form").UseFormReturn<FormSchema, any>;
};
