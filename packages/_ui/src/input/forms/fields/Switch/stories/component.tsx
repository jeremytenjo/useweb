import Component, { type SwitchProps as ComponentProps } from '../src'

// export const in order to automatically populate argtypes table https://storybook.js.org/docs/react/api/argtypes
export const Switch = Component

export type SwitchProps<FormSchema> = ComponentProps<FormSchema>
