//https://storybook.js.org/docs/react/writing-docs/docs-page
// https://github.com/storybookjs/storybook/tree/next/code/frameworks/nextjs?ref=storybook-blog
import React from 'react'
import Text from '@useweb/ui/Text'
import TableRow from '@useweb/ui/TableRow'

import InfiniteTable, { type InfiniteTableProps } from '../src'

type DataSchema = {
  id: string
  game: string
  status: string
  price: string
}

const gridTemplateColumns = '1fr 250px 250px'

const defaultArgs: InfiniteTableProps<DataSchema, any> = {
  dataId: 'InfiniteTable',
  currentUserUid: 'currentUserUid',
  emptyMessageProps: {
    title: 'No active clients',
  },
  loading: false,
  onGetError: ({ error }) => {
    console.log('error', error)
  },
  async fetcher() {
    return {
      data: [
        {
          id: '1',
          game: 'Game 1',
          status: 'Status 1',
          price: 'Price 1',
        },
        {
          id: '2',
          game: 'Game 2',
          status: 'Status 2',
          price: 'Price 2',
        },
        // Uncomment to show load more button, refresh thepage after uncommenting

        // {
        //   id: '3',
        //   game: 'Game 3',
        //   status: 'Status 3',
        //   price: 'Price 3',
        // },
      ],
      nextCursor: undefined,
      totalSize: 3,
    }
  },
  gridTemplateColumns,
  headerProps: {
    columns: [
      {
        content: <Text text={'Game'} tag='h4' />,
      },
      {
        content: <Text text={'Status'} tag='h4' />,
      },
      {
        content: <Text text={'Price'} tag='h4' />,
      },
    ],
  },
  list(props) {
    return props.dataListFn.data.map((data) => {
      return (
        <TableRow
          key={data.id}
          gridTemplateColumns={gridTemplateColumns}
          columns={[
            {
              content: <Text text={data.game} />,
            },
            {
              content: <Text text={data.status} />,
            },
            {
              content: <Text text={data.price} />,
            },
          ]}
        />
      )
    })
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
const Template = (args: InfiniteTableProps<any, any>) => {
  return (
    <>
      <InfiniteTable {...args} />
    </>
  )
}

export const Default = {
  render: (args: InfiniteTableProps<any, any>) => {
    return <Template {...args} />
  },
}

// export const Variant = {
//  ...Default,
//  args: {
//  ...defaultArgs,
// } as InfiniteTableProps<any></>
// }
