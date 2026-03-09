import Component, { type SelectProps as ComponentProps } from '../src'

// export const in order to automatically populate argtypes table https://storybook.js.org/docs/react/api/argtypes
export const Select = Component

export type SelectProps<FormSchema, OptionValueSchema> = ComponentProps<
  FormSchema,
  OptionValueSchema
>
