/// <reference types="react" />
import { BoxProps } from '@useweb/ui/Box';
export type CheckboxGroupProps<FormSchema, DataSchema extends string[]> = {
    name: keyof FormSchema;
    options: {
        label: string;
        value: DataSchema[0];
    }[];
    onChange?: (props: {
        value: DataSchema;
    }) => void;
    sx?: BoxProps['sx'];
};
export default function CheckboxGroup<FormSchema, DataSchema extends string[]>(props: CheckboxGroupProps<FormSchema, DataSchema>): JSX.Element;
