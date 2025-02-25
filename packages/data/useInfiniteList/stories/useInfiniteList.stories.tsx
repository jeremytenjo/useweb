//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'
import Button from '@useweb/ui/Button'
import Box from '@useweb/ui/Box'
import Text from '@useweb/ui/Text'

import useInfiniteList, { useInfiniteListCache } from '../src/index'

export default {
  title: 'Users/jeremytenjo/Dev/useweb/packages/data/useInfiniteList',
  component: useInfiniteList,
}

type DataSchema = {
  id: number
  name: string
}

const data = {
  1: [
    {
      id: 1,
      name: 'hello 1',
    },
  ],
  2: [
    {
      id: 2,
      name: 'hello 2',
    },
  ],
  3: [
    {
      id: 3,
      name: 'hello 3',
    },
  ],
}

const dataId = 'test'

const Template = () => {
  const list = useInfiniteList<DataSchema>({
    id: dataId,
    fetcher: async ({ latestCursor = 1 }) => {
      await new Promise((resolve) => {
        return setTimeout(resolve, 1000)
      })
      return {
        data: data[latestCursor],
        nextCursor: latestCursor + 1,
        totalSize: 3,
      }
    },
  })

  return (
    <>
      {list.loading && <p>Loading...</p>}

      <Box data-id='List' sx={{ mb: 2 }}>
        <p>Data:</p>
        {list.data.map((item) => {
          return (
            <Box key={item.id} sx={{}}>
              {item.name}
            </Box>
          )
        })}
      </Box>

      {list.hasMoreData && (
        <Button name='Load' onClick={list.getMoreData} loading={list.loadingMore} sx={{}}>
          Load More
        </Button>
      )}

      <UpdateProgrammatically />
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

const UpdateProgrammatically = () => {
  const listcache = useInfiniteListCache()

  return (
    <Box
      data-id='UpdateProgrammatically'
      sx={{
        mt: 2,
      }}
    >
      <Text text={`Update Programatiaclly`} tag='p' sx={{ mb: 1 }} />

      <Box
        data-id='Button'
        sx={{
          display: 'flex',
          gap: 2,
        }}
      >
        <Button
          name='Add'
          onClick={() => {
            listcache.mutate<DataSchema>({
              debug: true,
              method: 'add',
              id: dataId,
              data: {
                id: Math.random(),
                name: 'hello' + Math.random() + '!!!',
              },
            })
          }}
          sx={{
            width: 'fit-content',
          }}
        >
          Add
        </Button>

        <Button
          name='Update'
          onClick={() => {
            listcache.mutate<DataSchema>({
              debug: true,
              method: 'update',
              id: dataId,
              data: {
                id: 1,
                name: 'hello 1 !!!',
              },
            })
          }}
          sx={{
            width: 'fit-content',
          }}
        >
          Update
        </Button>

        <Button
          name='Remove'
          onClick={() => {
            listcache.mutate<DataSchema>({
              debug: true,
              method: 'remove',
              id: dataId,
              data: {
                id: 1,
                name: 'hello 1',
              },
            })
          }}
          sx={{
            width: 'fit-content',
          }}
        >
          Remove
        </Button>
      </Box>
    </Box>
  )
}

// const variantArgs: UseInfiniteListProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
