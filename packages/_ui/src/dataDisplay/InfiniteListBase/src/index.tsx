import type React from 'react'
import Box from '@useweb/ui/Box'
import ErrorMessage from '@useweb/ui/ErrorMessage'
import type { EmptyMessageProps } from '@useweb/ui/EmptyMessage'
import EmptyMessage from '@useweb/ui/EmptyMessage'
import type { ButtonProps } from '@useweb/ui/Button'
import Button from '@useweb/ui/Button'
import { useComponentUiTheme } from '@useweb/ui-theme'

export type InfiniteListBaseProps<DataSchema> = {
  data: DataSchema[]
  error: any
  loading: boolean
  itemComponent: (props: { data: DataSchema; index: number }) => any
  loadingComponent: React.ReactNode
  emptyMessageProps: EmptyMessageProps
  dataIsEmpty: boolean
  loadingMore?: boolean
  hasMoreData?: boolean
  sx?: ButtonProps['sx']
  listSx?: ButtonProps['sx']
  loadingItemsLength?: number
  loadingButtonProps?: Partial<ButtonProps>
  hasDataSx?: ButtonProps['sx']
  onLoadMore?: () => void
}

export default function InfiniteListBase<DataSchema extends { id: string | number }>(
  defaultProps: InfiniteListBaseProps<DataSchema>,
) {
  const { props, themeStyleOverrides } = useComponentUiTheme<
    InfiniteListBaseProps<DataSchema>
  >({
    defaultProps,
    componentName: 'InfiniteList',
  })

  const arrayfrom = Array.from({ length: props.loadingItemsLength || 10 }).map(
    (_, id) => {
      return {
        id: id.toString(),
      }
    },
  )
  const showError = props.error
  const showEmpty = props.dataIsEmpty && !showError
  const loading = props.loading && !showEmpty

  return (
    <Box
      data-id='InfiniteList'
      sx={{
        ...(themeStyleOverrides ?? {}),
        ...(props.sx || {}),
        ...(props?.data?.length && props.hasDataSx ? props.hasDataSx : ({} as any)),
      }}
    >
      {/* Data */}
      <Box
        data-id='InfiniteList_Data'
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
        {!props.loading &&
          !showError &&
          !props.dataIsEmpty &&
          Boolean(props.data) &&
          props.data.map((data, index) => {
            return <li key={data.id}>{props.itemComponent({ data, index })}</li>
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
          data-id='InfiniteList_Error'
          error={props.error}
          message={'Error loading. Please refresh the page.'}
        />
      )}

      {/* Empty */}
      {showEmpty && (
        <Box
          data-id='InfiniteList_Empty'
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

      {/* Pagination */}
      {props.hasMoreData && (
        <Button
          data-id='InfiniteList_LoadMoreButton'
          name='LoadMore'
          onClick={props.onLoadMore}
          loading={props.loadingMore}
          {...(props.loadingButtonProps ?? {})}
          sx={{ mt: 2, ...(props.loadingButtonProps?.sx || {}) }}
        >
          Load More
        </Button>
      )}
    </Box>
  )
}
