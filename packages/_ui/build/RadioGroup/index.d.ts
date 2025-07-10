/// <reference types="react" />
import { type BoxProps } from '@mui/material/Box';
export type RadioGroupProps<FormSchema, ValueSchema = string> = {
    name: keyof FormSchema;
    options: {
        value: ValueSchema;
        component: any;
    }[];
    onChange?: (newValue: {
        value: ValueSchema;
    }) => any;
    sx?: BoxProps['sx'];
    radioWrapperSx?: BoxProps['sx'];
};
/**
 * @example
 * <RadioGroup name='recipeQuery' options={[]} />
 */
export default function RadioGroup<FormSchema, ValueSchema = string>(defaultProps: RadioGroupProps<FormSchema, ValueSchema>): JSX.Element;
