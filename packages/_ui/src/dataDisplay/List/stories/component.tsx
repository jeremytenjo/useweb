import Component, { type ListProps as ComponentProps } from '../src'

// export const in order to automatically populate argtypes table https://storybook.js.org/docs/react/api/argtypes
export const List = Component

export type ListProps<DataItemType, ListItemPropsTypes = any> = ComponentProps<
  DataItemType,
  ListItemPropsTypes
>
