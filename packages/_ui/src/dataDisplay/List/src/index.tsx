import React, { Fragment } from 'react'
import Box, { type BoxProps } from '@mui/material/Box'

type ListItemProps<DataItemType, ListItemPropsTypes = any> = (props: {
  itemData: DataItemType
  index: number
  listItemProps: ListItemPropsTypes
}) => any

export type ListProps<DataItemType, ListItemPropsTypes = any> = {
  data: any[]
  ListItemComponent: ListItemProps<DataItemType, ListItemPropsTypes>
  listItemProps?: any
  sx?: BoxProps['sx']
  onItemClick?: (data: { data: any }) => any
  AdjacentItem?: ListItemProps<DataItemType, ListItemPropsTypes>
  EmptyDataComponent?: any
}

export default function List<DataItemType, ListItemPropsTypes = any>({
  data = [],
  ListItemComponent,
  listItemProps = {},
  sx = {},
  onItemClick = () => null,
  AdjacentItem,
  EmptyDataComponent = null,
}: ListProps<DataItemType, ListItemPropsTypes>) {
  return (
    <Wrapper sx={sx as any} data-id='List'>
      {data?.length ? (
        <Items
          data={data}
          ListItemComponent={ListItemComponent}
          listItemProps={listItemProps}
          onItemClick={onItemClick}
          AdjacentItem={AdjacentItem}
        />
      ) : (
        EmptyDataComponent
      )}
    </Wrapper>
  )
}

function Wrapper<DataItemType>({ children, sx = {} as ListProps<DataItemType>['sx'] }) {
  return (
    <Box
      component='ul'
      sx={{ display: 'grid', margin: '0', padding: '0', listStyle: 'none', ...sx }}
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
}) {
  return data.map((item, index) => {
    const key = String(item?.id as any) + Math.random() + index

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
        onClick={(e) => onItemClick({ event: e, data: item })}
      />
    )
  }

  return (
    <Box
      component='li'
      onClick={(e) => onItemClick({ event: e, data: item })}
      sx={{
        listStyle: 'none',
      }}
    >
      <Child index={index} itemData={item} listItemProps={listItemProps} />
    </Box>
  )
}
