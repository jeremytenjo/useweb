export type HiddenFieldProps<FormSchema, Name extends keyof FormSchema> = {
    name: Name;
    value: FormSchema[Name] | undefined;
};
/**
 * @example
 * <HiddenField name='recipeQuery' placeholder='Search recipe' />
 */
export default function HiddenField<FormSchema, Name extends keyof FormSchema>(props: HiddenFieldProps<FormSchema, Name>): any;
