//https://storybook.js.org/docs/react/writing-docs/docs-page
// https://github.com/storybookjs/storybook/tree/next/code/frameworks/nextjs?ref=storybook-blog
import React from 'react'
import Text from '@useweb/ui/Text'

import InfiniteTable, { type InfiniteTableProps } from '../src'

const defaultArgs: InfiniteTableProps<any> = {
  dataId: 'InfiniteTable',
  currentUserUid: 'currentUserUid',
  emptyMessageProps: {
    title: 'No active clients',
  },
  loading: false,
  onGetError: ({ error }) => {
    console.log('error', error)
  },
  async fetcher(props) {
    return {
      data: [],
      nextCursor: undefined,
      totalSize: 0,
    }
  },
  gridTemplateColumns: '250px',
  headerProps: {
    columns: [
      {
        content: <Text text={'Game'} tag='h4' />,
      },
    ],
  },
  list(props) {
    return <div>list</div>
  },
}

export default {
  title: 'dataDisplay/InfiniteTable/InfiniteTable',
  component: InfiniteTable,
  args: defaultArgs,
  parameters: {
    signInAs: false,
  },
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const Template = (args: InfiniteTableProps<any>) => {
  return (
    <>
      <InfiniteTable {...args} />
    </>
  )
}

export const Default = {
  render: (args: InfiniteTableProps<any>) => {
    return <Template {...args} />
  },
}

// export const Variant = {
//  ...Default,
//  args: {
//  ...defaultArgs,
// } as InfiniteTableProps<any></>
// }
