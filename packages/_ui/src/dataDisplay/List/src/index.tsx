import React, { Fragment } from 'react'
import Box, { type BoxProps } from '@mui/material/Box'

type ListItemProps<DataItemType, ListItemPropsTypes = any> = (props: {
  itemData: DataItemType
  index: number
  listItemProps: ListItemPropsTypes
}) => any

export type ListProps<DataItemType, ListItemPropsTypes = any> = {
  data: (DataItemType | undefined)[]
  ListItemComponent: ListItemProps<DataItemType, ListItemPropsTypes>
  listItemKeyName?: keyof DataItemType
  listItemProps?: any
  sx?: BoxProps['sx']
  onItemClick?: (data: { data: any }) => any
  AdjacentItem?: ListItemProps<DataItemType, ListItemPropsTypes>
  EmptyDataComponent?: any
  horizontalFullWidth?: boolean
  leftSpace?: string | string[]
  'data-id'?: string
}

export default function List<DataItemType, ListItemPropsTypes = any>({
  data = [],
  ListItemComponent,
  listItemProps = {},
  sx = {},
  onItemClick = () => {
    return null
  },
  AdjacentItem,
  EmptyDataComponent = null,
  horizontalFullWidth,
  leftSpace,
  listItemKeyName,
  ...rest
}: ListProps<DataItemType, ListItemPropsTypes>) {
  return (
    <Wrapper
      sx={sx as any}
      data-id={rest?.['data-id'] || 'List'}
      horizontalFullWidth={horizontalFullWidth}
      leftSpace={leftSpace}
    >
      {data?.length ? (
        <Items
          data={data}
          ListItemComponent={ListItemComponent}
          listItemProps={listItemProps}
          onItemClick={onItemClick}
          AdjacentItem={AdjacentItem}
          listItemKeyName={listItemKeyName as string}
        />
      ) : (
        EmptyDataComponent
      )}
    </Wrapper>
  )
}

function Wrapper<DataItemType>({
  children,
  sx = {} as ListProps<DataItemType>['sx'],
  horizontalFullWidth,
  leftSpace,
  ...rest
}) {
  return (
    <Box
      data-id={rest?.['data-id'] || 'List'}
      component='ul'
      sx={{
        display: 'grid',
        margin: '0',
        padding: '0',
        listStyle: 'none',
        ...((horizontalFullWidth ? horizontalFullWidthStyles({ leftSpace }) : {}) as any),
        ...sx,
      }}
    >
      {children}
    </Box>
  )
}

function Items({
  data,
  ListItemComponent,
  listItemProps = {},
  onItemClick,
  AdjacentItem,
  listItemKeyName = 'id',
}) {
  return data.map((item, index) => {
    if (!item) return null

    const key = typeof item === 'string' ? item : item?.[listItemKeyName]

    if (!key) {
      throw new Error(
        `Missing key in list item, listItemKeyName set to ${listItemKeyName} ${JSON.stringify(
          item,
        )}`,
      )
    }

    return (
      <Fragment key={key}>
        <Li
          Child={ListItemComponent}
          onItemClick={onItemClick}
          index={index}
          item={item}
          listItemProps={listItemProps}
        />

        {AdjacentItem && (
          <Li
            Child={AdjacentItem}
            onItemClick={onItemClick}
            index={index}
            item={item}
            listItemProps={listItemProps}
            outputRaw
          />
        )}
      </Fragment>
    )
  })
}

const Li = ({ onItemClick, index, item, listItemProps, Child, outputRaw = false }) => {
  if (outputRaw) {
    return (
      <Child
        index={index}
        itemData={item}
        listItemProps={listItemProps}
        onClick={(e) => {
          return onItemClick({ event: e, data: item })
        }}
      />
    )
  }

  return (
    <Box
      component='li'
      onClick={(e) => {
        return onItemClick({ event: e, data: item })
      }}
      sx={{
        listStyle: 'none',
      }}
    >
      <Child index={index} itemData={item} listItemProps={listItemProps} />
    </Box>
  )
}

const horizontalFullWidthStyles = ({ leftSpace }) => {
  return {
    gridTemplateColumns: 'fit-content(100%)',
    gridAutoFlow: 'column',
    whiteSpace: 'nowrap',
    overflowX: 'auto',
    maxWidth: '100vw',
    justifyContent: 'start',

    '&::-webkit-scrollbar': {
      display: 'none',
    },
    ...(leftSpace ? { '&:before': { content: "''", width: leftSpace } } : {}),
    '&:after': { content: "''", width: '0.1px' },
  }
}
