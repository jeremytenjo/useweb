import Component, { type FormProps as ComponentProps } from '../src'

// export const in order to automatically populate argtypes table https://storybook.js.org/docs/react/api/argtypes
export const Form = Component

export type FormProps<FormSchema> = ComponentProps<FormSchema>
