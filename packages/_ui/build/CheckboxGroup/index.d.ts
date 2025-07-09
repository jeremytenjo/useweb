/// <reference types="react" />
import { type BoxProps } from '@useweb/ui/Box';
import { CustomFieldProps } from '@useweb/ui/CustomField';
export type CheckboxGroupProps<FormSchema, DataSchema extends string[]> = {
    name: keyof FormSchema;
    options: {
        label: string;
        value: DataSchema[0];
    }[];
    onChange?: (props: {
        value: DataSchema;
    }) => void;
    header?: CustomFieldProps<FormSchema, any>['header'];
    sx?: BoxProps['sx'];
    innerSx?: BoxProps['sx'];
};
export default function CheckboxGroup<FormSchema, DataSchema extends string[]>(props: CheckboxGroupProps<FormSchema, DataSchema>): JSX.Element;
