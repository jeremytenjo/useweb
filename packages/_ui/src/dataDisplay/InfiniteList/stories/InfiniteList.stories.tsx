//https://storybook.js.org/docs/react/writing-docs/docs-page
// https://github.com/storybookjs/storybook/tree/next/code/frameworks/nextjs?ref=storybook-blog
import React from 'react'

import InfiniteList, { type InfiniteListProps } from '../src'

const defaultArgs: InfiniteListProps<any> = {
  dataId: 'InfiniteList',
  emptyMessageProps: {
    title: 'No active items',
  },
  loading: false,

  async fetcher() {
    return {
      data: [],
      nextCursor: undefined,
      totalSize: 0,
    }
  },
  loadingComponent: <div>loading</div>,
  onGetError: ({ error }) => {
    console.log('error', error)
  },
  list() {
    return <div>list</div>
  },
}

export default {
  title: 'dataDisplay/InfiniteList/InfiniteList',
  component: InfiniteList,
  args: defaultArgs,
  parameters: {
    signInAs: false,
  },
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const Template = (args: InfiniteListProps<any>) => {
  return (
    <>
      <InfiniteList {...args} />
    </>
  )
}

export const Default = {
  render: (args: InfiniteListProps<any>) => {
    return <Template {...args} />
  },
}

// export const Variant = {
//  ...Default,
//  args: {
//  ...defaultArgs,
// } as InfiniteListProps<any></>
// }
