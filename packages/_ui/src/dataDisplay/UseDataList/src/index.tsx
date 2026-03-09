import type React from 'react'
import type { BoxProps } from '@useweb/ui/Box'
import Box from '@useweb/ui/Box'
import type { EmptyMessageProps } from '@useweb/ui/EmptyMessage'
import EmptyMessage from '@useweb/ui/EmptyMessage'
import ErrorMessage from '@useweb/ui/ErrorMessage'
import type { UseDataReturn } from '@useweb/use-data'

export type UseDataListProps<DataSchema> = {
  asyncFunctionVariable: UseDataReturn<DataSchema, any, any>
  itemComponent: (props: { data: DataSchema }) => any
  loading: boolean
  loadingComponent: React.ReactNode
  emptyMessageProps: EmptyMessageProps
  sx?: BoxProps['sx']
  listSx?: BoxProps['sx']
  loadingItemsLength?: number
  onGetError: (props: { error: any }) => any
}

export default function UseDataList<DataSchema>(props: UseDataListProps<DataSchema>) {
  const arrayfrom = Array.from({ length: props.loadingItemsLength || 10 }).map(
    (_, id) => {
      return {
        id: id.toString(),
      }
    },
  )
  const showError = props.asyncFunctionVariable.get.error
  const showEmpty = props.asyncFunctionVariable.get.dataIsEmpty && !showError
  const loading =
    (props.loading || props.asyncFunctionVariable.get.fetching) && !showEmpty

  return (
    <Box
      data-id='UseDataList'
      sx={{
        ...(props.sx || {}),
      }}
    >
      {/* Data */}
      <Box
        data-id='UseDataList_Data'
        component='ul'
        sx={{
          display: 'grid',
          listStyle: 'none',
          padding: 0,
          margin: 0,
          gap: 2,

          '& li': {
            display: 'contents',
          },

          ...(props.listSx || {}),
        }}
      >
        {!props.asyncFunctionVariable.get.fetching &&
          !showError &&
          !props.asyncFunctionVariable.get.dataIsEmpty &&
          props.asyncFunctionVariable.get.data.map((data, id) => {
            return <li key={id}>{props.itemComponent({ data })}</li>
          })}

        {/* Loading */}
        {loading &&
          arrayfrom.map((_, id) => {
            return <li key={id}>{props.loadingComponent}</li>
          })}
      </Box>

      {/* Error */}
      {showError && (
        <ErrorMessage
          data-id='UseDataList_Error'
          error={props.asyncFunctionVariable.get.error}
          message={'Error loading. Please refresh the page.'}
          sx={{}}
        />
      )}

      {/* Empty */}
      {showEmpty && (
        <Box
          data-id='UseDataList_Empty'
          sx={{
            width: '100%',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Box data-id='Inner' sx={{}}>
            <EmptyMessage {...props.emptyMessageProps} />
          </Box>
        </Box>
      )}
    </Box>
  )
}
