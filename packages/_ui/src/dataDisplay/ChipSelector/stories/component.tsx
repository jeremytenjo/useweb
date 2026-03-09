import Component, { type ChipSelectorProps as ComponentProps } from '../src'

// export const in order to automatically populate argtypes table https://storybook.js.org/docs/react/api/argtypes
export const ChipSelector = Component

export type ChipSelectorProps<FormSchema> = ComponentProps<FormSchema>
