import Component from '../src'

// export const in order to automatically populate argtypes table https://storybook.js.org/docs/react/api/argtypes
export const Typography = Component

export type TypographyProps = Parameters<typeof Component>[0]
