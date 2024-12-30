import React from 'react';
import { type BoxProps } from '@mui/material/Box';
import type { UseFormReturn } from 'react-hook-form';
import { useFormContext, type FieldValues } from 'react-hook-form';
import type { PartialRequired } from '@useweb/use-data';
export { useFormContext, UseFormReturn as FormContextSchema };
export declare const ignoreFormValueName = "ignoreFormValueName";
export type FormProps<FormSchema> = {
    children: any;
    onSubmit: (props: {
        formValues: FormSchema;
        formContext: UseFormReturn<FormSchema, any>;
    }) => any;
    defaultValues?: PartialRequired<FormSchema>;
    sx?: BoxProps['sx'];
    resetOnSubmission?: boolean;
    onChange?: (props: {
        formValues: FormSchema;
        changedValue: keyof FormSchema;
    }) => any;
    'data-id'?: string;
    className?: string;
    htmlFormElementProps?: React.DetailedHTMLProps<React.FormHTMLAttributes<HTMLFormElement>, HTMLFormElement>;
};
/**
 * [Docs](https://react-hook-form.com/api/useform)
 * @example
 * <Form onSubmit={onSubmit}></Form>
 */
export default function Form<FormSchema>(props: FormProps<FormSchema>): JSX.Element;
/**
 * Use to reset values from within a form.
 * eg set default values after a fetch completes
 */
export declare function ResetForm<FormProps extends FieldValues = FieldValues>(props: {
    resetIfTrue: boolean | string | number | undefined;
    formValues: FormProps | undefined;
}): any;
/**
 * Use to use form context in a child field
 */
export declare function FormContext<FormProps extends FieldValues = FieldValues>(props: {
    field: (props: {
        formContext: UseFormReturn<FormProps, any>;
    }) => any;
}): any;
