import React from 'react';
import { useFormContext } from '@useweb/ui/Form';
import type { ButtonProps } from '@useweb/ui/Button';
export type ManualSubmitFormButtonProps<FormSchema> = {
    onSubmit: (props: {
        formValues: FormSchema;
        formContext: ReturnType<typeof useFormContext<FormSchema>>;
    }) => any;
    label: string;
    buttonProps?: Partial<ButtonProps>;
    children?: React.ReactNode;
};
export default function ManualSubmitFormButton<FormSchema>(props: ManualSubmitFormButtonProps<FormSchema>): JSX.Element;
