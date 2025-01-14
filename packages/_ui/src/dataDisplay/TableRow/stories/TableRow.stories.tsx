//https://storybook.js.org/docs/react/writing-docs/docs-page
// https://github.com/storybookjs/storybook/tree/next/code/frameworks/nextjs?ref=storybook-blog
import React from 'react'

import TableRow, { TableRowSkeletons, type TableRowProps } from '../src/index'

const defaultArgs: TableRowProps = {
  gridTemplateColumns: 'minmax(100px, 1fr) 100px 125px 150px 200px',
  columns: [
    {
      content: 'Pending creator',
    },
    {
      content: 'Pending creator',
    },
    {
      content: 'Pending creator',
    },
    {
      content: 'Pending creator',
    },
    {
      content: 'Pending creator',
    },
  ],
}

export default {
  title: 'lib/components/table/Table Row',
  component: TableRow,
  args: defaultArgs,
  parameters: {
    signInAs: false,
  },
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const Template = (args: TableRowProps) => {
  return (
    <>
      <TableRow {...args} />
      <TableRow {...args} isHeader={false} />
      <TableRow {...args} isHeader={false} />
      <TableRow {...args} isHeader={false} />
    </>
  )
}

export const Default = {
  render: (args: TableRowProps) => {
    return <Template {...args} />
  },
}

export const Skeletons = {
  render: () => {
    return (
      <TableRowSkeletons
        gridTemplateColumns='minmax(100px, 1fr) 100px 125px 150px 200px'
        columnsLength={5}
      />
    )
  },
}

export const Header = {
  ...Default,
  args: {
    ...defaultArgs,
    isHeader: true,
  } as TableRowProps,
}

// export const Variant = {
//  ...Default,
//  args: {
//  ...defaultArgs,
// } as TableRowProps
// }
