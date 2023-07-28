//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'
import Button from '@useweb/ui/Button'
import Box from '@useweb/ui/Box'

import useInfiniteList from '../src/index'

export default {
  title: 'Users/jeremytenjo/Dev/useweb/packages/data/useInfiniteList',
  component: useInfiniteList,
}

const data = {
  1: [
    {
      id: 1,
    },
  ],
  2: [
    {
      id: 2,
    },
  ],
  3: [
    {
      id: 3,
    },
  ],
}

const Template = () => {
  const list = useInfiniteList<{
    id: number
  }>({
    id: 'test',
    fetcher: async ({ latestCursor = 1 }) => {
      await new Promise((resolve) => setTimeout(resolve, 1000))
      return {
        data: data[latestCursor],
        nextCursor: latestCursor + 1,
        totalSize: 3,
        // asdf: '',
      }
    },
  })

  return (
    <>
      {list.loading && <p>Loading...</p>}

      <Box data-id='List' sx={{ mb: 2 }}>
        <p>Data:</p>
        {list.data.map((item) => (
          <Box key={item.id} sx={{}}>
            {item.id}
          </Box>
        ))}
      </Box>

      {list.hasMoreData && (
        <Button name='Load' onClick={list.getMoreData} loading={list.loadingMore} sx={{}}>
          Load More
        </Button>
      )}
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

// const variantArgs: UseInfiniteListProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
