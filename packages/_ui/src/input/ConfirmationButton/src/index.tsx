import type React from 'react'
import { useState } from 'react'
import Button, { type ButtonProps } from '@useweb/ui/Button'
import Dialog, { type DialogProps } from '@useweb/ui/Dialog'
import ErrorMessage from '@useweb/ui/ErrorMessage'
import { useComponentUiTheme } from '@useweb/ui-theme'
import useAsync, { type UseAsyncProps } from '@useweb/use-async'

export type ConfirmationButtonProps<
  FetcherReturn = any,
  FnpayloadSchema = any,
  ErrorCauseSchema = any,
> = {
  triggerButtonProps: Omit<ButtonProps, 'children'> & {
    label?: string | React.ReactNode
    'data-id'?: string
    customComponent?: any
  }
  dialogProps: Omit<DialogProps, 'open' | 'onClose' | 'children'> & {
    children?: any
    'data-id'?: string
  }
  fn: Omit<UseAsyncProps<FnpayloadSchema, FetcherReturn>, 'onResult'>
  acceptButtonProps: Partial<ButtonProps> & {
    acceptText: string
    'data-id'?: string
    onClickCondition?: () =>
      | {
          preventExec?: boolean
        }
      | undefined
  }
  errorMessage?: string
  onAccept?: (props: { result: FetcherReturn }) => void
  onCancel?: () => void
  cancelButtonProps?: Partial<ButtonProps> & {
    cancelText?: string
    'data-id'?: string
  }
  customErrorComponent?: React.ComponentType<{
    error: Error | string
    message: string | Error
    errorCause: ErrorCauseSchema
  }>
}

/**
 *
 * @example 
 *  <ConfirmationButton
      fn={{
        fn: removeJob,
      }}
      acceptButtonProps={{
        acceptText: 'Discard draft',
      }}
      triggerButtonProps={{
        name: 'discard draft',
        label: 'Discard draft',
        variant: 'text',
        sx: {
          width: 'fit-content',
          color: 'semantic.error.100',
          whiteSpace: 'nowrap',
        },
      }}
      dialogProps={{
        title: 'Discard draft',
      }}
    />
 */
export default function ConfirmationButton<
  FetcherReturn = any,
  FnpayloadSchema = any,
  ErrorCauseSchema extends object = any,
>(
  defaultProps: ConfirmationButtonProps<FetcherReturn, FnpayloadSchema, ErrorCauseSchema>,
) {
  const { props, themeStyleOverrides } = useComponentUiTheme<ConfirmationButtonProps>({
    defaultProps,
    componentName: 'ConfirmationButton',
  })

  const [openDialog, setOpenDialog] = useState(false)
  const fn = useAsync<any, FetcherReturn, ErrorCauseSchema>({
    ...props.fn,
    onResult(result) {
      props.onAccept && props.onAccept(result)
      closeDialog()
    },
  })

  const openDialogTrigger = () => {
    setOpenDialog(true)
  }

  const closeDialog = () => {
    setOpenDialog(false)
  }
  const acceptButtonVariant = 'severe' as any
  const triggerButtonVariant = 'severe' as any
  const cancelButtonVariant = 'white' as any
  const { acceptText, onClickCondition, ...acceptButtonProps } =
    props.acceptButtonProps || {}
  const { cancelText, ...cancelButtonProps } = props.cancelButtonProps || {}

  return (
    <>
      {!props.triggerButtonProps?.customComponent ? (
        <Button
          variant={triggerButtonVariant}
          {...props.triggerButtonProps}
          onClick={openDialogTrigger}
        >
          {props.triggerButtonProps.label}
        </Button>
      ) : (
        <div
          data-id={
            props.triggerButtonProps['data-id'] || 'ConfirmationButtonCustomTriggerButton'
          }
          onClick={openDialogTrigger}
        >
          {props.triggerButtonProps.customComponent}
        </div>
      )}

      <Dialog
        hideXIcon
        {...props.dialogProps}
        open={openDialog}
        onClose={closeDialog}
        sx={{
          ...(props.dialogProps?.sx || {}),
          ...themeStyleOverrides,
        }}
        ctasSx={{
          '& [data-id="CTAS"]': {
            justifyContent: ['space-between', 'end'],
            width: ['100%', 'fit-content'],
          },
        }}
        ctas={
          <>
            <Button
              data-id='ConfirmationButtonCancelButton'
              sx={{
                width: 'fit-content',
              }}
              name='cancel'
              variant={cancelButtonVariant}
              {...cancelButtonProps}
              onClick={() => {
                closeDialog()
                props.onCancel && props.onCancel()
              }}
            >
              {cancelText || 'Cancel'}
            </Button>
            <Button
              data-id='ConfirmationButtonAcceptButton'
              name='accept'
              variant={acceptButtonVariant}
              {...acceptButtonProps}
              sx={{
                width: 'fit-content',
                ...(props.acceptButtonProps?.sx || {}),
              }}
              loading={fn.loading}
              onClick={() => {
                const res = onClickCondition && onClickCondition()

                if (res?.preventExec) {
                  return
                }

                fn.exec()
              }}
            >
              {acceptText}
            </Button>
          </>
        }
      >
        {props.dialogProps.children || 'Missing message or dialogProps.children'}

        {props?.customErrorComponent && fn.error ? (
          <props.customErrorComponent
            error={fn.error}
            message={props.errorMessage || fn.publicErrorMessage || fn.error}
            errorCause={fn.errorCause}
          />
        ) : (
          <ErrorMessage
            sx={{
              mt: 1,
            }}
            error={fn.error}
            message={props.errorMessage || fn.publicErrorMessage || fn.error}
          />
        )}
      </Dialog>
    </>
  )
}
